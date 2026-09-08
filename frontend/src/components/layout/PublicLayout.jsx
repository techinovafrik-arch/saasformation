import { Outlet } from 'react-router-dom'
import Header from './Header'

// Layout des pages publiques (Landing, Catalogue, CoursDetail, Connexion, Inscription) :
// header commun avec navigation, au-dessus du contenu de chaque page.
export default function PublicLayout() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  )
}
