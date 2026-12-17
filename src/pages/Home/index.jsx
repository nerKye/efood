import Hero from '../../components/Hero'
import ListaRestaurantes from '../../components/ListaRestaurantes'
import restaurantes from '../../data/restaurantes'

const Home = () => (
  <>
    <Hero />
    <ListaRestaurantes restaurantes={restaurantes} />
  </>
)

export default Home
