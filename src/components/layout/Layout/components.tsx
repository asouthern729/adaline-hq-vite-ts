import { useContext } from "react"
import AppCtx from "@/context/context"
import { useHandleLoginBtn } from "./hooks"

export const Header = () => {

  return (
    <header className="flex-1 p-4">
      <div className="flex items-center gap-4">
        <span className="text-6xl font-bold font-indie-flower text-shadow-2xs">Adaline HQ</span>
      `<HeaderIcon />
      </div>
    </header>
  )
}

export const SignInBtn = () => {
  const { visible, onClick } = useHandleLoginBtn()

  if(!visible) return null

  return (
    <div className="flex-none">
      <button 
        className="btn btn-primary btn-sm" 
        onClick={onClick}>
          Sign in with Google
      </button>
    </div>
  )
}

export const Footer = () => {

  return (
    <footer className="footer footer-center w-full bg-primary text-primary-content p-4">
      <span className="font-indie-flower text-3xl py-8 uppercase font-bold tracking-widest">Developed By Daddy</span>
    </footer>
  )
}

const HeaderIcon = () => {
  const { headerIconSrc } = useContext(AppCtx)

  return (
    <img src={headerIconSrc} className="rounded-xl w-20" />
  )
}