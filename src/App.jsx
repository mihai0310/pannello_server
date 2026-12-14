// src/App.jsx
import "./App.css"
import { sistema, servers, avvisi } from "./Dati.js"
import { contaPerStato, cpuMedia, piuLento, trovaServer } from "./Calcoli.js"
import Intestazione from "./Intestazione.jsx"
import Riepilogo from "./Riepilogo.jsx"
import GrigliaServer from "./GrigliaServer.jsx"
import ServerInEvidenza from "./ServerInEvidenza.jsx"
import Avvisi from "./Avvisi"

function App() {
  const online = servers.filter(s => s.online).length
  const cercato = "db-01"

  return (
    <div className="pannello">
      <Intestazione
        nome={sistema.nome}
        aggiornato={sistema.aggiornato}
        online={online}
        totale={servers.length}
      />
      <Riepilogo
        ok={contaPerStato(servers, "ok")}
        attenzione={contaPerStato(servers, "attenzione")}
        critici={contaPerStato(servers, "critico")}
        offline={contaPerStato(servers, "offline")}
        mediaCpu={cpuMedia(servers)}
        lento={piuLento(servers)}
      />
      <GrigliaServer servers={servers} />
      <ServerInEvidenza cercato={cercato} server={trovaServer(servers, cercato)} />
      <Avvisi elenco={avvisi} />
    </div>
  )
}

export default App