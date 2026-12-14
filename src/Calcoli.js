// src/calcoli.js — logica pura: niente JSX, niente React.

export const SOGLIE = { attenzione: 70, critico: 90 }

export function statoServer(server) {
  return !server.online
    ? "offline"
    : server.cpu >= SOGLIE.critico
      ? "critico"
      : server.cpu >= SOGLIE.attenzione
        ? "attenzione"
        : "ok"
}

export function contaPerStato(servers, stato) {
  return servers.filter(s => statoServer(s) === stato).length
}

export function cpuMedia(servers) {
  const online = servers.filter(s => s.online)
  if (online.length === 0) return null
  return online.reduce((somma, s) => somma + s.cpu, 0) / online.length
}

export function piuLento(servers) {
  return servers
    .filter(s => s.online)
    .reduce((lento, s) => (lento === null || s.latenza > lento.latenza ? s : lento), null)
}

export function trovaServer(servers, nome) {
  return servers.find(s => s.nome === nome)
}