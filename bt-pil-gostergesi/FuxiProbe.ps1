# Fuxi-H3 USB alicisini (VID 040B / PID 0897) dinler, gelen HID raporlarini ekrana ve dosyaya yazar.
# Sadece OKUR; cihaza hicbir sey gondermez.
$cs = @'
using System; using System.Collections.Concurrent; using System.Runtime.InteropServices; using System.Threading;
using Microsoft.Win32.SafeHandles;
public static class Hid {
  [DllImport("kernel32.dll", CharSet=CharSet.Unicode, SetLastError=true)] static extern SafeFileHandle CreateFile(string n, uint acc, uint share, IntPtr sec, uint disp, uint flags, IntPtr t);
  [DllImport("kernel32.dll", SetLastError=true)] static extern bool ReadFile(SafeFileHandle h, byte[] buf, int len, out int read, IntPtr ov);
  [DllImport("hid.dll")] static extern bool HidD_GetPreparsedData(SafeFileHandle h, out IntPtr p);
  [DllImport("hid.dll")] static extern bool HidD_FreePreparsedData(IntPtr p);
  [DllImport("hid.dll")] static extern int HidP_GetCaps(IntPtr p, out Caps c);
  [StructLayout(LayoutKind.Sequential)] public struct Caps {
    public ushort Usage, UsagePage, InputReportByteLength, OutputReportByteLength, FeatureReportByteLength;
    [MarshalAs(UnmanagedType.ByValArray, SizeConst=17)] public ushort[] Reserved;
    public ushort NumberLinkCollectionNodes, NumberInputButtonCaps, NumberInputValueCaps, NumberInputDataIndices,
      NumberOutputButtonCaps, NumberOutputValueCaps, NumberOutputDataIndices,
      NumberFeatureButtonCaps, NumberFeatureValueCaps, NumberFeatureDataIndices;
  }
  public static ConcurrentQueue<string> Log = new ConcurrentQueue<string>();
  public static string Start(string path, string tag) {
    var h = CreateFile(path, 0xC0000000, 3, IntPtr.Zero, 3, 0, IntPtr.Zero);
    if (h.IsInvalid) { h = CreateFile(path, 0, 3, IntPtr.Zero, 3, 0, IntPtr.Zero); if (h.IsInvalid) return "ACILAMADI hata=" + Marshal.GetLastWin32Error(); }
    IntPtr pp; Caps c;
    if (!HidD_GetPreparsedData(h, out pp)) return "bilgi okunamadi";
    HidP_GetCaps(pp, out c); HidD_FreePreparsedData(pp);
    int len = c.InputReportByteLength;
    string info = String.Format("UsagePage=0x{0:X} Usage=0x{1:X} GirisRaporu={2} CikisRaporu={3} OzellikRaporu={4}", c.UsagePage, c.Usage, len, c.OutputReportByteLength, c.FeatureReportByteLength);
    if (len > 0) {
      var t = new Thread(() => {
        var buf = new byte[len];
        while (true) {
          int n;
          if (!ReadFile(h, buf, len, out n, IntPtr.Zero)) { Log.Enqueue(tag + " okuma durdu (hata " + Marshal.GetLastWin32Error() + ")"); break; }
          Log.Enqueue(tag + " " + BitConverter.ToString(buf, 0, n));
        }
      });
      t.IsBackground = true; t.Start();
    }
    return info;
  }
}
'@
Add-Type -TypeDefinition $cs
$dosya = Join-Path $PSScriptRoot 'fuxi-cikti.txt'
"" | Out-File $dosya
function Yaz($m) { Write-Host $m; Add-Content -Path $dosya -Value $m }

$aygitlar = Get-PnpDevice -PresentOnly -Class HIDClass -ErrorAction SilentlyContinue | Where-Object { $_.InstanceId -like 'HID\VID_040B&PID_0897*' }
if (-not $aygitlar) { Yaz 'Fuxi-H3 alicisi bulunamadi. Alici USB''de takili mi?'; Read-Host 'Kapatmak icin Enter'; exit }
$i = 0
foreach ($d in $aygitlar) {
    $i++
    $yol = '\\?\' + $d.InstanceId.Replace('\','#') + '#{4d1e55b2-f16f-11cf-88cb-001111000030}'
    $bilgi = [Hid]::Start($yol, "[A$i]")
    Yaz ("[A$i] " + $d.InstanceId)
    Yaz ("      " + $bilgi)
}
Yaz ''
Yaz 'Dinleniyor. Simdi sirayla yapin ve her adimdan sonra 10 sn bekleyin:'
Yaz '  1) Kulakligi kapatip acin   2) Ses seviyesini degistirin   3) Sarj kablosunu takip cikarin   4) Mikrofonu kapatip acin'
Yaz 'Bitirince bu pencereyi kapatin, sonra fuxi-cikti.txt dosyasinin icindekini bana gonderin.'
Yaz ''
$bas = Get-Date
while (((Get-Date) - $bas).TotalMinutes -lt 15) {
    $s = $null
    while ([Hid]::Log.TryDequeue([ref]$s)) { Yaz ((Get-Date).ToString('HH:mm:ss') + ' ' + $s) }
    Start-Sleep -Milliseconds 100
}
