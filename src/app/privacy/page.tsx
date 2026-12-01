import type { Metadata } from "next";
import Link from "next/link";
import { HeroInterno } from "@/components/HeroInterno";
import { ProsaTesto } from "@/components/Prosa";
import { NotaBozza } from "@/components/NotaBozza";
import { Sezione } from "@/components/Sezione";
import { metaPagina } from "@/lib/seo";
import { getPaginaLegale, getSeoPagina, getSito } from "@/lib/dati-sito";
import { TestoLegale } from "@/components/TestoLegale";

export async function generateMetadata(): Promise<Metadata> {
  return metaPagina({
    titolo: "Privacy policy",
    descrizione: "Informativa sul trattamento dei dati personali raccolti tramite il sito Cultivar.",
    percorso: "/privacy",
    seo: await getSeoPagina("privacy"),
  });
}

/**
 * Il testo si scrive in WordPress (pagina con slug "privacy"); segnaposto {{ragione_sociale}}, {{sede}},
 * {{piva}}, {{email}}, {{telefono}}. Quello qui sotto è il testo di riserva, usato solo se WordPress non risponde.
 * TESTO SEGNAPOSTO: struttura tipica di un'informativa ex artt. 13-14 Reg. UE 2016/679,
 * da far validare e completare dal legale prima della pubblicazione.
 */
export default async function Privacy() {
  const [legale, site] = await Promise.all([getPaginaLegale("privacy"), getSito()]);
  const t = site.titolare;
  return (
    <>
      <HeroInterno occhiello="Note legali" titolo="Privacy policy" tono="kraft" stretto />
      <Sezione stretto>
        {legale ? (
          <>
            {legale.mostraNotaBozza && <NotaBozza />}
            <TestoLegale html={legale.html} />
          </>
        ) : (
          <>
        <NotaBozza />
        <ProsaTesto>
          <h2>Titolare del trattamento</h2>
          <p>
            {t.ragioneSociale}, {t.sede}, P.IVA {t.piva}. Contatto per la privacy:{" "}
            <a href={`mailto:${t.email}`}>{t.email}</a>.
          </p>
          <h2>Quali dati trattiamo</h2>
          <p>
            Attraverso il modulo contatti raccogliamo nome e cognome, indirizzo email, il profilo che scegli (consumatore,
            buyer, operatore Ho.Re.Ca., produttore, stampa, altro) e il testo del messaggio.
            Gli strumenti di statistica e di pubblicità si attivano solo con il tuo consenso (vedi sotto e cookie policy).
          </p>
          <h2>Statistiche e pubblicità</h2>
          <p>
            Se accetti, tramite Google Analytics e Google Ads vengono trattati dati di navigazione (come identificativi nei cookie, pagine viste, dispositivo) per statistiche sulle visite, misurazione delle campagne pubblicitarie e annunci personalizzati. Google riceve questi dati. La base giuridica è il tuo consenso (art. 6, par. 1, lett. a, Reg. UE 2016/679), che puoi revocare in qualsiasi momento dalle preferenze cookie.
          </p>
          <h2>Perché e su quale base</h2>
          <p>
            Usiamo questi dati solo per rispondere alla tua richiesta. La base giuridica è il tuo consenso (art. 6,
            par. 1, lett. a, Reg. UE 2016/679), che puoi revocare in qualsiasi momento.
          </p>
          <h2>Per quanto tempo</h2>
          <p>[Da definire: tempo di conservazione dei messaggi, ad esempio 12 mesi dall’ultima comunicazione.]</p>
          <h2>A chi li comunichiamo</h2>
          <p>
            I dati sono visti dal personale autorizzato di {t.ragioneSociale} e dal fornitore del servizio email usato per
            recapitare i messaggi [da indicare]. Non sono diffusi né venduti.
          </p>
          <h2>I tuoi diritti</h2>
          <p>
            Puoi chiedere accesso, rettifica, cancellazione, limitazione, opposizione e portabilità dei dati scrivendo a{" "}
            <a href={`mailto:${t.email}`}>{t.email}</a>. Hai inoltre diritto di proporre reclamo al Garante per la
            protezione dei dati personali.
          </p>
          <h2>Video e cookie</h2>
          <p>
            I documentari sono ospitati su YouTube. Che cosa succede quando li guardi è spiegato nella{" "}
            <Link href="/cookie">cookie policy</Link>.
          </p>
        </ProsaTesto>
          </>
        )}
      </Sezione>
    </>
  );
}
