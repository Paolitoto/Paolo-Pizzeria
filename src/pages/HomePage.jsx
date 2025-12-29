import Hero from '../components/layout/Hero'

function HomePage({ setCurrentPage }) {
  return (
    <>
      <Hero setCurrentPage={setCurrentPage} />
    </>
  )
}

export default HomePage
