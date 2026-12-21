import type { Metadata } from "next";
import { PITTOGRAMMA } from "@/components/Blocchi";
import { HeroInterno } from "@/components/HeroInterno";
import { InvitoCanale } from "@/components/InvitoCanale";
import { JsonLd } from "@/components/JsonLd";
import { Sezione } from "@/components/Sezione";
import { Meta, TitoloDisplay } from "@/components/Testo";
import { VideoYouTube } from "@/components/VideoYouTube";
import { getDocumentari } from "@/lib/content";
import { durataIso } from "@/lib/format";
import { assoluto, metaPagina } from "@/lib/seo";
import { getSeoPagina, getShort, getSito, getTesti } from "@/lib/dati-sito";
import s from "./pagina.module.css";

// ISR: gli episodi arrivano dal CMS
export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const [testi, seo] = await Promise.all([getTesti(), getSeoPagina("documentari")]);
  return metaPagina({ titolo: "Documentari", descrizione: testi.documentari.intro, percorso: "/documentari", seo });
}

export default async function Documentari() {
  const [documentari, testi, site, sezioneShort] = await Promise.all([getDocumentari(), getTesti(), getSito(), getShort()]);
  const t = testi.documentari;

  const dati = documentari.map((d) => ({
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: d.titolo,
    description: d.descrizione,
    url: assoluto(`/documentari#${d.slug}`),
    ...(d.durata ? { duration: durataIso(d.durata) } : {}),
    contentLocation: { "@type": "Place", name: d.luogo },
    inLanguage: "it",
    publisher: { "@type": "Organization", name: site.titolare.ragioneSociale },
    // Google richiede miniatura e data di caricamento: arrivano insieme al video definitivo
    ...(d.youtubeId
      ? {
          embedUrl: `https://www.youtube-nocookie.com/embed/${d.youtubeId}`,
          thumbnailUrl: d.copertina ? assoluto(d.copertina.src) : `https://i.ytimg.com/vi/${d.youtubeId}/hqdefault.jpg`,
        }
      : d.copertina
        ? { thumbnailUrl: assoluto(d.copertina.src) }
        : {}),
    ...(d.dataPubblicazione ? { uploadDate: d.dataPubblicazione } : {}),
  }));

  return (
    <>
      <JsonLd dati={dati} />
      <HeroInterno
        occhiello="Documentari"
        titolo={t.titolo}
        intro={t.intro}
        decorazione={{ src: PITTOGRAMMA, larghezza: 340 }}
      />

      <Sezione className={s.elenco}>
        {documentari.map((d) => (
          <article key={d.slug} id={d.slug} className={s.episodio} aria-labelledby={`${d.slug}-titolo`}>
            <VideoYouTube
              titolo={d.titolo}
              youtubeId={d.youtubeId}
              copertina={d.copertina}
              durata={d.durata}
            />
            <div className={s.testo}>
              <span className={s.numero} aria-hidden="true">
                {d.numero}
              </span>
              <Meta>Episodio {d.numero}</Meta>
              <TitoloDisplay as="h2" id={`${d.slug}-titolo`} dimensione="l" minuscolo={false}>
                {d.titolo}
              </TitoloDisplay>
              <dl className={s.scheda}>
                <dt>{t.etichette.territorio}</dt>
                <dd>{d.luogo}</dd>
                {d.durata ? (
                  <>
                    <dt>{t.etichette.durata}</dt>
                    <dd>{d.durata}</dd>
                  </>
                ) : (
                  <>
                    <dt>Stato</dt>
                    <dd>In arrivo</dd>
                  </>
                )}
              </dl>
              <p>{d.descrizione}</p>
            </div>
          </article>
        ))}
      </Sezione>

      {sezioneShort.short.length > 0 && (
        <Sezione className={s.inBreve}>
          <div className={s.short}>
            <div className={s.testo}>
              <Meta>In breve</Meta>
              <TitoloDisplay as="h2" dimensione="l" minuscolo={false}>
                {sezioneShort.titolo}
              </TitoloDisplay>
              <p>{sezioneShort.intro}</p>
            </div>
            <div className={s.elencoShort}>
              {sezioneShort.short.map((v, i) => (
                <figure key={v.youtubeId + i} className={s.videoShort}>
                  <VideoYouTube
                    titolo={v.titolo ?? `Cultivar in breve ${i + 1}`}
                    youtubeId={v.youtubeId}
                    copertina={v.fermoImmagine}
                  />
                  {v.titolo && <figcaption>{v.titolo}</figcaption>}
                </figure>
              ))}
            </div>
          </div>
        </Sezione>
      )}

      <InvitoCanale />
    </>
  );
}
