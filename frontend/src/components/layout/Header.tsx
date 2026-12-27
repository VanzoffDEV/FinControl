
import {
  Menu,
  X,
  Bell,
  UserRound,
} from 'lucide-react'

interface HeaderProps {
  title: string
  isMenuOpen: boolean
  onMenuClick: () => void
}

function Header({
  title,
  isMenuOpen,
  onMenuClick,
}: HeaderProps) {
  return (
    <header className="flex items-center justify-between
      gap-4 bg-sidebar border-b border-border
      px-4 md:px-6 py-4">

      {/* Menu mobile e título */}
      <div className="flex items-center gap-4 min-w-0">

        <button
          type="button"
          onClick={onMenuClick}
          aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          className="md:hidden p-2 rounded-lg
            text-text-secondary hover:bg-card
            hover:text-primary transition-colors"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <h1 className="text-xl md:text-2xl font-bold
          text-text-primary truncate">
          {title}
        </h1>

      </div>

      {/* Notificações e perfil */}
      <div className="flex items-center gap-3 md:gap-5 shrink-0">

        {/* Notificações - apenas visual por enquanto */}
        <div
          className="p-2 text-text-secondary"
          title="Notificações"
        >
          <Bell size={22} aria-label="Notificações" />
        </div>

        {/* Divisória */}
        <div className="h-8 w-px bg-border" />

        {/* Perfil do usuário */}
        <div className="flex items-center gap-3">

          <div className="w-10 h-10 rounded-full
            bg-card flex items-center justify-center
            text-primary">
            <UserRound size={22} />
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-text-primary">
              Minha conta
            </p>

            <p className="text-xs text-text-secondary">
              Usuário
            </p>
          </div>

        </div>

      </div>
    </header>
  )
}

export default Header
