# Bluetooth Pil Paneli - bagli Bluetooth cihazlarin sarj durumunu kucuk bir panelde gosterir.
# Ek program gerektirmez (Windows 10/11 + PowerShell 5.1).
Add-Type -AssemblyName System.Windows.Forms, System.Drawing
[System.Windows.Forms.Application]::EnableVisualStyles()

$YenilemeSaniye = 20
$UyariYuzdesi   = 20

# --- Arka planda cihazlari okuyan kod (arayuzu dondurmamak icin ayri thread'de calisir) ---
$sorgu = {
    $keyBat = '{104EA319-6EE2-4701-BD47-8DDBF425BBE5} 2'
    $keyCon = '{83DA6326-97A6-4088-9453-A1923F573B29} 15'
    $liste = @{}
    $aygitlar = Get-PnpDevice -PresentOnly -ErrorAction SilentlyContinue |
        Where-Object { $_.InstanceId -like 'BTHENUM\DEV_*' -or $_.InstanceId -like 'BTHLE\DEV_*' }
    foreach ($d in $aygitlar) {
        $ad = $d.FriendlyName
        if ([string]::IsNullOrWhiteSpace($ad)) { continue }
        $bat = $null; $con = $null
        try { $bat = (Get-PnpDeviceProperty -InstanceId $d.InstanceId -KeyName $keyBat -ErrorAction Stop).Data } catch {}
        try { $con = (Get-PnpDeviceProperty -InstanceId $d.InstanceId -KeyName $keyCon -ErrorAction Stop).Data } catch {}
        # Bagli degilse atla (baglanti bilgisi okunamazsa ve pil varsa goster)
        if ($con -eq $false) { continue }
        if ($con -eq $null -and $bat -eq $null) { continue }
        $yuzde = $null
        if ($bat -ne $null) { $yuzde = [int]$bat }
        if (-not $liste.ContainsKey($ad) -or ($liste[$ad] -eq $null -and $yuzde -ne $null)) { $liste[$ad] = $yuzde }
    }
    $sonuc = @()
    foreach ($k in ($liste.Keys | Sort-Object)) { $sonuc += [pscustomobject]@{ Ad = $k; Yuzde = $liste[$k] } }
    ,$sonuc
}

$script:cihazlar = @()
$script:ilkOkuma = $false
$script:uyarilan = @{}
$script:is = $null
$script:ps = $null

function Okumayi-Baslat {
    if ($script:ps -ne $null) { return }
    $script:ps = [powershell]::Create()
    [void]$script:ps.AddScript($sorgu)
    $script:is = $script:ps.BeginInvoke()
}

# --- Pencere ---
$renkArka = [System.Drawing.Color]::FromArgb(30, 32, 38)
$renkYazi = [System.Drawing.Color]::FromArgb(235, 237, 242)
$renkSoluk = [System.Drawing.Color]::FromArgb(140, 146, 160)
$renkBos = [System.Drawing.Color]::FromArgb(58, 61, 70)

$form = New-Object System.Windows.Forms.Form
$form.FormBorderStyle = 'None'
$form.StartPosition = 'Manual'
$form.TopMost = $true
$form.ShowInTaskbar = $false
$form.BackColor = $renkArka
$form.Width = 270
$form.Height = 80
$form.Opacity = 0.96

$panel = New-Object System.Windows.Forms.Panel
$panel.Dock = 'Fill'
$form.Controls.Add($panel)
# titresimi onlemek icin cift tamponlama
$panel.GetType().GetProperty('DoubleBuffered', [System.Reflection.BindingFlags]'Instance,NonPublic').SetValue($panel, $true, $null)

$fontBaslik = New-Object System.Drawing.Font('Segoe UI', 8.5, [System.Drawing.FontStyle]::Bold)
$fontAd = New-Object System.Drawing.Font('Segoe UI', 9.5)
$fontYuzde = New-Object System.Drawing.Font('Segoe UI', 9.5, [System.Drawing.FontStyle]::Bold)

function Konumla {
    $wa = [System.Windows.Forms.Screen]::PrimaryScreen.WorkingArea
    $form.Left = $wa.Right - $form.Width - 12
    $form.Top = $wa.Bottom - $form.Height - 12
}

function Boyutla {
    $satir = [Math]::Max($script:cihazlar.Count, 1)
    $form.Height = 34 + ($satir * 34) + 8
    Konumla
}

$panel.Add_Paint({
    param($s, $e)
    $g = $e.Graphics
    $g.SmoothingMode = 'AntiAlias'
    $g.TextRenderingHint = 'ClearTypeGridFit'
    $firca = New-Object System.Drawing.SolidBrush($renkSoluk)
    $g.DrawString('BLUETOOTH PIL', $fontBaslik, $firca, 14, 10)
    $firca.Dispose()
    $y = 34
    if (-not $script:ilkOkuma) {
        $f = New-Object System.Drawing.SolidBrush($renkSoluk)
        $g.DrawString('Okunuyor...', $fontAd, $f, 14, $y + 4); $f.Dispose()
        return
    }
    if ($script:cihazlar.Count -eq 0) {
        $f = New-Object System.Drawing.SolidBrush($renkSoluk)
        $g.DrawString('Bagli Bluetooth cihaz yok', $fontAd, $f, 14, $y + 4); $f.Dispose()
        return
    }
    foreach ($c in $script:cihazlar) {
        $ad = $c.Ad
        if ($ad.Length -gt 24) { $ad = $ad.Substring(0, 23) + '...' }
        $fy = New-Object System.Drawing.SolidBrush($renkYazi)
        $g.DrawString($ad, $fontAd, $fy, 14, $y)
        $fy.Dispose()
        $kutuX = 14; $kutuY = $y + 21; $kutuW = 242; $kutuH = 5
        $bos = New-Object System.Drawing.SolidBrush($renkBos)
        $g.FillRectangle($bos, $kutuX, $kutuY, $kutuW, $kutuH); $bos.Dispose()
        if ($c.Yuzde -ne $null) {
            $p = [Math]::Max(0, [Math]::Min(100, $c.Yuzde))
            if ($p -le $UyariYuzdesi) { $renk = [System.Drawing.Color]::FromArgb(239, 83, 80) }
            elseif ($p -le 50) { $renk = [System.Drawing.Color]::FromArgb(255, 193, 7) }
            else { $renk = [System.Drawing.Color]::FromArgb(76, 217, 100) }
            $dolu = New-Object System.Drawing.SolidBrush($renk)
            $g.FillRectangle($dolu, $kutuX, $kutuY, [int]($kutuW * $p / 100), $kutuH); $dolu.Dispose()
            $metin = "%$p"
            $yb = New-Object System.Drawing.SolidBrush($renk)
            $boy = $g.MeasureString($metin, $fontYuzde)
            $g.DrawString($metin, $fontYuzde, $yb, 256 - $boy.Width + 4, $y); $yb.Dispose()
        } else {
            $metin = 'pil bilgisi yok'
            $sb = New-Object System.Drawing.SolidBrush($renkSoluk)
            $boy = $g.MeasureString($metin, $fontAd)
            $g.DrawString($metin, $fontAd, $sb, 256 - $boy.Width + 4, $y); $sb.Dispose()
        }
        $y += 34
    }
})

# --- Surukleme ---
$script:surukle = $false; $script:fark = $null
$panel.Add_MouseDown({ if ($_.Button -eq 'Left') { $script:surukle = $true; $script:fark = $_.Location } })
$panel.Add_MouseMove({ if ($script:surukle) { $form.Left += $_.X - $script:fark.X; $form.Top += $_.Y - $script:fark.Y } })
$panel.Add_MouseUp({ $script:surukle = $false })

# --- Sistem tepsisi ---
$tray = New-Object System.Windows.Forms.NotifyIcon
$tray.Icon = [System.Drawing.SystemIcons]::Information
$tray.Text = 'Bluetooth Pil Paneli'
$tray.Visible = $true
$menu = New-Object System.Windows.Forms.ContextMenuStrip
$miGoster = $menu.Items.Add('Paneli goster / gizle')
$miYenile = $menu.Items.Add('Simdi yenile')
$miCik = $menu.Items.Add('Kapat')
$tray.ContextMenuStrip = $menu
$panel.ContextMenuStrip = $menu
$miGoster.Add_Click({ if ($form.Visible) { $form.Hide() } else { $form.Show() } })
$tray.Add_DoubleClick({ if ($form.Visible) { $form.Hide() } else { $form.Show() } })
$miYenile.Add_Click({ Okumayi-Baslat })
$miCik.Add_Click({ $tray.Visible = $false; $tray.Dispose(); [System.Windows.Forms.Application]::Exit() })

# --- Zamanlayici: biten okumayi al, yenisini baslat ---
$zamanlayici = New-Object System.Windows.Forms.Timer
$zamanlayici.Interval = 1000
$script:sayac = 0
$zamanlayici.Add_Tick({
    if ($script:ps -ne $null -and $script:is.IsCompleted) {
        try {
            $sonuc = $script:ps.EndInvoke($script:is)
            $script:cihazlar = @($sonuc | ForEach-Object { $_ })
            $script:ilkOkuma = $true
            foreach ($c in $script:cihazlar) {
                if ($c.Yuzde -ne $null -and $c.Yuzde -le $UyariYuzdesi) {
                    if (-not $script:uyarilan.ContainsKey($c.Ad)) {
                        $script:uyarilan[$c.Ad] = $true
                        $tray.ShowBalloonTip(5000, 'Pil azaliyor', "$($c.Ad): %$($c.Yuzde)", 'Warning')
                    }
                } elseif ($c.Yuzde -ne $null -and $c.Yuzde -gt ($UyariYuzdesi + 10)) {
                    $script:uyarilan.Remove($c.Ad)
                }
            }
        } catch { $script:ilkOkuma = $true }
        $script:ps.Dispose(); $script:ps = $null; $script:is = $null
        Boyutla
        $panel.Invalidate()
    }
    $script:sayac++
    if ($script:sayac -ge $YenilemeSaniye) { $script:sayac = 0; Okumayi-Baslat }
})

Boyutla
$form.Add_Shown({ Okumayi-Baslat; $zamanlayici.Start() })
[System.Windows.Forms.Application]::Run($form)
