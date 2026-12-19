'use client'
import Link from 'next/link'
import { FaAngleDown } from 'react-icons/fa'
import LogoutButton from './LogoutButton'
import { useSession } from '@/utils/useSession'

// Desktop account menu. A client island so the navbar (and every marketing page) can be
// prerendered as static HTML instead of reading cookies on each request.
export default function NavAuth() {
  const user = useSession()

  // Reserve the space while loading to avoid layout shift.
  if (user === undefined) return <div className="min-w-40 h-[68px]" aria-hidden />

  if (user) {
    return (

                        <ul className="flex items-center gap-[25px]">
                          <li className="leading-[164%] relative py-5 group">
                            <Link
                              href="#"
                              className="flex items-center gap-1 font-semibold text-lg  group-hover:text-primary-foreground transition-all duration-500"
                            >
                              {user?.username}
                              <span className="">
                                <FaAngleDown size={20} />
                              </span>
                            </Link>

                            <ul className="absolute top-full z-10 bg-background shadow-sm min-w-56 transition-all duration-500 opacity-0 invisible translate-y-5 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0">
                              <li>
                                <Link
                                  href="/dashboard"
                                  className=" font-semibold  hover:text-cream-foreground hover:bg-primary transition-all duration-500 py-3 px-2.5 block border-b border-b-slate-300"
                                >
                                  Dashboard
                                </Link>
                              </li>
                              <li>
                                <Link
                                  href="/dashboard/profile"
                                  className=" font-semibold  hover:text-cream-foreground hover:bg-primary transition-all duration-500 py-3 px-2.5 block border-b border-b-slate-300"
                                >
                                  Profile
                                </Link>
                              </li>
                              {user?.role === 'admin' && (
                                <li>
                                  <Link
                                    href="/admin/dashboard"
                                    className=" font-semibold  hover:text-cream-foreground hover:bg-primary transition-all duration-500 py-3 px-2.5 block border-b border-b-slate-300"
                                  >
                                    Admin
                                  </Link>
                                </li>
                              )}
                              <li>
                                <LogoutButton />
                              </li>
                            </ul>
                          </li>
                        </ul>
    )
  }

  return (
                        <ul>
                          <li className="relative py-5 group">
                            <a className="flex items-center  group-hover:text-primary-foreground font-semibold text-lg text-gray-800 transition-colors duration-300 hover:text-primary-600">
                              Sign Up / Sign In
                              <span className="ml-2 text-[#1CBBB4] transition-transform duration-300 group-hover:rotate-180">
                                <FaAngleDown size={19} />
                              </span>
                            </a>
                            <ul className="absolute top-full left-0 z-10 mt-2 bg-white shadow-lg min-w-56 transition-all duration-300 opacity-0 invisible translate-y-4 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0">
                              <li>
                                <Link
                                  href="/auth/login"
                                  className="block py-3 px-4 font-semibold text-gray-700 hover:text-white hover:bg-[#F6972C] transition-colors duration-300 border-b border-gray-200"
                                >
                                  Sign In
                                </Link>
                              </li>
                              <li>
                                <Link
                                  href="/auth/register"
                                  className="block py-3 px-4 font-semibold text-gray-700 hover:text-white hover:bg-[#F6972C] transition-colors duration-300 border-b border-gray-200"
                                >
                                  Sign Up
                                </Link>
                              </li>
                            </ul>
                          </li>
                        </ul>
                      
  )
}
