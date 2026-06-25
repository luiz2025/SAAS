'use client'
import { signOut } from 'next-auth/react'
import { Bell, LogOut, ChevronDown } from 'lucide-react'
import { useState } from 'react'

interface TopbarProps {
  user: { name?: string; email?: string; plan?: string }
}

export function Topbar({ user }: TopbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="h-14 bg-white border-b border-gray-100 flex items-center px-6 gap-4 flex-shrink-0 z-10">
      <div className="flex-1" />
      <button className="relative w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition text-gray-500">
        <Bell className="w-4 h-4" />
      </button>
      <div className="relative">
        <button
          onClick={() => setMenuOpen(v => !v)}
          className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-gray-50 transition"
        >
          <div className="w-7 h-7 rounded-full bg-violet-100 flex items-center justify-center text-violet-700 text-xs font-semibold">
            {user.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div className="text-left hidden sm:block">
            <div className="text-xs font-medium text-gray-800 leading-none">{user.name}</div>
            <div className="text-[10px] text-gray-400 mt-0.5">{user.plan || 'STARTER'}</div>
          </div>
          <ChevronDown className="w-3 h-3 text-gray-400" />
        </button>
        {menuOpen && (
          <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-200 rounded-xl shadow-lg py-1 z-50">
            <div className="px-3 py-2 border-b border-gray-100">
              <div className="text-xs font-medium text-gray-800 truncate">{user.name}</div>
              <div className="text-[10px] text-gray-400 truncate">{user.email}</div>
            </div>
            <button
              onClick={() => signOut({ callbackUrl: '/login' })}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition"
            >
              <LogOut className="w-4 h-4" />
              Sair
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
