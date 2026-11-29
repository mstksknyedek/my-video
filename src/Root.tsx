import { Composition, Folder } from "remotion";
import { HelloWorld } from "./HelloWorld";
import { Logo } from "./HelloWorld/Logo";
import { Title } from "./HelloWorld/Title";
import { KisacasiShort } from "./kisacasi/KisacasiShort";
import { KarakterOnizleme } from "./kisacasi/karakterler/KarakterOnizleme";
import { StandupOnizleme } from "./kisacasi/StandupOnizleme";
import { MesajEkraniOnizleme } from "./kisacasi/MesajEkraniOnizleme";
import { Video01AileGrubu } from "./kisacasi/videolar/Video01AileGrubu";
import { Video01SesliMesaj } from "./kisacasi/videolar/Video01SesliMesaj";
import { Video02Sinek } from "./kisacasi/videolar/Video02Sinek";
import { Video10StandupKidemliUzman } from "./kisacasi/videolar/Video10StandupKidemliUzman";
import { Video11StandupUcuncuYol } from "./kisacasi/videolar/Video11StandupUcuncuYol";
import { Video12StandupBirLokma } from "./kisacasi/videolar/Video12StandupBirLokma";
import { Video13StandupOlmayanPedal } from "./kisacasi/videolar/Video13StandupOlmayanPedal";
import { Video14StandupSaksiyaGunaydin } from "./kisacasi/videolar/Video14StandupSaksiyaGunaydin";
import { Video15StandupEsyaDegilKutu } from "./kisacasi/videolar/Video15StandupEsyaDegilKutu";
import { Video16StandupSuIcGecer } from "./kisacasi/videolar/Video16StandupSuIcGecer";
import { Video17StandupGelmiyor } from "./kisacasi/videolar/Video17StandupGelmiyor";
import { Video18StandupYolUstu } from "./kisacasi/videolar/Video18StandupYolUstu";
import { Video19StandupIsimYazan } from "./kisacasi/videolar/Video19StandupIsimYazan";
import { Video20StandupSesliMesaj } from "./kisacasi/videolar/Video20StandupSesliMesaj";
import { Video09StandupTabela } from "./kisacasi/videolar/Video09StandupTabela";
import { Video08StandupPoset } from "./kisacasi/videolar/Video08StandupPoset";
import { Video07DugunTakiDefteri } from "./kisacasi/videolar/Video07DugunTakiDefteri";
import { Video05AnneninKaplari } from "./kisacasi/videolar/Video05AnneninKaplari";
import { Video06KarincaDogdun } from "./kisacasi/videolar/Video06KarincaDogdun";

// Each <Composition> is an entry in the sidebar!

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Kisacasi">
        <Composition
          id="KisacasiShort"
          component={KisacasiShort}
          durationInFrames={450}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="KarakterOnizleme"
          component={KarakterOnizleme}
          durationInFrames={180}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="StandupOnizleme"
          component={StandupOnizleme}
          durationInFrames={240}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="AileGrubuAnimatik"
          component={MesajEkraniOnizleme}
          durationInFrames={780}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Video01AileGrubu"
          component={Video01AileGrubu}
          durationInFrames={849}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Video01SesliMesaj"
          component={Video01SesliMesaj}
          durationInFrames={672}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Video02Sinek"
          component={Video02Sinek}
          durationInFrames={780}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Video11StandupUcuncuYol"
          component={Video11StandupUcuncuYol}
          durationInFrames={1846}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Video12StandupBirLokma"
          component={Video12StandupBirLokma}
          durationInFrames={2163}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Video13StandupOlmayanPedal"
          component={Video13StandupOlmayanPedal}
          durationInFrames={2045}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Video14StandupSaksiyaGunaydin"
          component={Video14StandupSaksiyaGunaydin}
          durationInFrames={1877}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Video15StandupEsyaDegilKutu"
          component={Video15StandupEsyaDegilKutu}
          durationInFrames={1701}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Video16StandupSuIcGecer"
          component={Video16StandupSuIcGecer}
          durationInFrames={2532}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Video17StandupGelmiyor"
          component={Video17StandupGelmiyor}
          durationInFrames={2264}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Video18StandupYolUstu"
          component={Video18StandupYolUstu}
          durationInFrames={2157}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Video19StandupIsimYazan"
          component={Video19StandupIsimYazan}
          durationInFrames={2079}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Video20StandupSesliMesaj"
          component={Video20StandupSesliMesaj}
          durationInFrames={1859}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Video10StandupKidemliUzman"
          component={Video10StandupKidemliUzman}
          durationInFrames={1855}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Video09StandupTabela"
          component={Video09StandupTabela}
          durationInFrames={2067}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Video08StandupPoset"
          component={Video08StandupPoset}
          durationInFrames={1335}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Video07DugunTakiDefteri"
          component={Video07DugunTakiDefteri}
          durationInFrames={684}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Video05AnneninKaplari"
          component={Video05AnneninKaplari}
          durationInFrames={690}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Video06KarincaDogdun"
          component={Video06KarincaDogdun}
          durationInFrames={690}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
      <Folder name="Elements">
        <Composition
          id="Logo"
          component={Logo}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            logoColor1: "#91EAE4",
            logoColor2: "#86A8E7",
          }}
        />
        <Composition
          id="Title"
          component={Title}
          durationInFrames={115}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            titleText: "Welcome to Remotion",
            titleColor: "#000000",
          }}
        />
      </Folder>
      <Composition
        // You can take the "id" to render a video:
        // bunx remotion render HelloWorld
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        // You can override these props for each render:
        // https://www.remotion.dev/docs/parametrized-rendering
        defaultProps={{
          titleText: "Welcome to Remotion",
          titleColor: "#000000",
        }}
      />

    </>
  );
};
