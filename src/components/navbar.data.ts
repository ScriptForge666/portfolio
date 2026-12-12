import type { Component } from 'vue'
import { Boxes, Layers, Send, User } from '@lucide/vue'

interface NavbarLink {
  id: number
  label: string
  href: string
  icon: Component
}

export const NavbarLinks: NavbarLink[] = [
  { id: 1, label: '关于我', href: '#about', icon: User },
  { id: 2, label: '核心项目', href: '#projects', icon: Boxes },
  { id: 3, label: '技术栈', href: '#skills', icon: Layers },
  { id: 4, label: '联系方式', href: '#contact', icon: Send },
]
