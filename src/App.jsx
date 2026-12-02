import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import LayoutPublico from './componentes/LayoutPublico'
import RotaRestrita from './componentes/RotaRestrita'
import Inicio from './paginas/Inicio'
import Indicadores from './paginas/Indicadores'
import IndicadoresPublicos from './paginas/IndicadoresPublicos'
import Relatorios from './paginas/Relatorios'
import StatusApi from './paginas/StatusApi'
import ExplorarTurista from './paginas/turista/Explorar'
import InicioTurista from './paginas/turista/InicioTurista'
import Favoritos from './paginas/turista/Favoritos'
import Sobre from './paginas/Sobre'
import Explorar from './paginas/Explorar'
import Entrar from './paginas/Entrar'
import NaoEncontrada from './paginas/NaoEncontrada'
import { AreaComerciante, AreaPrefeitura, AreaTurista } from './paginas/Areas'
import InicioComerciante from './paginas/comerciante/InicioComerciante'
import Enviar from './paginas/comerciante/Enviar'
import Historico from './paginas/comerciante/Historico'
import Estabelecimento from './paginas/comerciante/Estabelecimento'
import Guia from './paginas/comerciante/Guia'
import VisaoGeral from './paginas/prefeitura/VisaoGeral'
import Envios from './paginas/prefeitura/Envios'
import Inventario from './paginas/prefeitura/Inventario'
import Estabelecimentos from './paginas/prefeitura/Estabelecimentos'
import RelatoriosGerenciais from './paginas/prefeitura/RelatoriosGerenciais'
import { comportamentoRolagem } from './util/ganchos'

// Ao trocar de página: volta ao topo, ou rola até a âncora (#contato etc.)
function GerenciarRolagem() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const alvo = document.getElementById(hash.slice(1))
      if (alvo) {
        requestAnimationFrame(() => alvo.scrollIntoView({ behavior: comportamentoRolagem(), block: 'start' }))
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <>
      <GerenciarRolagem />
      <Routes>
        <Route element={<LayoutPublico />}>
          <Route index element={<Inicio />} />
          <Route path="indicadores-publicos" element={<IndicadoresPublicos />} />
          <Route path="conheca-a-cidade" element={<Explorar />} />
          <Route path="explorar" element={<Navigate to="/conheca-a-cidade" replace />} />
          <Route path="sobre" element={<Sobre />} />
          <Route path="status-api" element={<StatusApi />} />
          {/* Pedem login de qualquer perfil */}
          <Route element={<RotaRestrita />}>
            <Route path="indicadores" element={<Indicadores />} />
            <Route path="relatorios" element={<Relatorios />} />
          </Route>
          {/* O guia do Cadastur agora fica na área do comerciante */}
          <Route path="cadastur" element={<Navigate to="/comerciante/guia" replace />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Route>

        <Route path="entrar" element={<Entrar />} />

        <Route path="turista" element={<AreaTurista />}>
          <Route index element={<InicioTurista />} />
          <Route path="explorar" element={<ExplorarTurista />} />
          <Route path="favoritos" element={<Favoritos />} />
        </Route>

        <Route path="comerciante" element={<AreaComerciante />}>
          <Route index element={<InicioComerciante />} />
          <Route path="enviar" element={<Enviar />} />
          <Route path="historico" element={<Historico />} />
          <Route path="estabelecimento" element={<Estabelecimento />} />
          <Route path="guia" element={<Guia />} />
        </Route>

        <Route path="prefeitura" element={<AreaPrefeitura />}>
          <Route index element={<VisaoGeral />} />
          <Route path="envios" element={<Envios />} />
          <Route path="estabelecimentos" element={<Estabelecimentos />} />
          <Route path="relatorios" element={<RelatoriosGerenciais />} />
          <Route path="inventario" element={<Inventario />} />
        </Route>
      </Routes>
    </>
  )
}
