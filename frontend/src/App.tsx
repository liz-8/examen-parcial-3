import { useEffect, useState } from "react"
import Carrousel from "./components/organisms/Carrousel"
import Footer from "./components/organisms/Footer"
import Header from "./components/organisms/Header"
import ProductContainer from "./products/components/ProductContainer"
import type { Product } from "./products/types/Product"
import { getProducts } from "./products/services/products.service"
import type { Brand } from "./brands/types/Brand"
import { getBrands } from "./brands/services/brands.service"

const BRANDS_LIMIT = 3;

function App() {

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  // marcas
  const [brands, setBrands] = useState<Brand[]>([]);
  const [brandsPage, setBrandsPage] = useState<number>(1);
  const [brandsTotalPages, setBrandsTotalPages] = useState<number>(0);
  const [brandsLoading, setBrandsLoading] = useState<boolean>(false);
  const [brandsError, setBrandsError] = useState<boolean>(false);

  const getData = async ()=>{
    const products = await getProducts({});
    setLoading(false);
    products!==null ? setProducts(products) : setProducts([]);
  }

  const getBrandsData = async (page: number)=>{
    const response = await getBrands({page, limit: BRANDS_LIMIT});
    setBrandsLoading(false);
    if (response === null) {
      setBrandsError(true);
      setBrands([]);
      return;
    }
    setBrandsError(false);
    setBrands(response.brands);
    setBrandsTotalPages(response.totalPages);
  }

  useEffect(()=>{
    setLoading(true);
    getData()
  }, []);

  useEffect(()=>{
    setBrandsLoading(true);
    getBrandsData(brandsPage);
  }, [brandsPage]);

  return (
    <>
    {/* header */}
      <Header />

      <main id="inicio">
        {/* banner */}
        <section>
          <h1>Encuentra tus productos favoritos</h1>
          <p>Descubre nuestra selección de productos.</p>
          <a href="#productos">Ver productos</a>
        </section>
        {/* carrousel */}
        <Carrousel text="" carrouselItems={[]}/>
        {/* product container */}
        {loading? <span>cargando...</span>:  <ProductContainer title="nuevo" products={products}/>}

        {/* marcas */}
        <section id="marcas" className="max-w-6xl mx-auto py-12 px-6">
          <h2>Marcas</h2>
          {brandsLoading ? <span>cargando...</span>
            : brandsError ? <p>No se pudieron cargar las marcas. Intenta más tarde.</p>
            : brands.length === 0 ? <p>No hay marcas disponibles</p>
            : <Carrousel
                text=""
                carrouselItems={brands.map(brand => ({ text: brand.name, description: brand.description }))}
              />}

          {!brandsError && brandsTotalPages > 1 && (
            <div className="flex gap-4 items-center mt-4">
              <button
                disabled={brandsPage === 1 || brandsLoading}
                onClick={() => setBrandsPage(brandsPage - 1)}
              >
                Anterior
              </button>
              <span>Página {brandsPage} de {brandsTotalPages}</span>
              <button
                disabled={brandsPage === brandsTotalPages || brandsLoading}
                onClick={() => setBrandsPage(brandsPage + 1)}
              >
                Siguiente
              </button>
            </div>
          )}
        </section>

      </main>
      {/* footer */}
      <Footer/>
    </>
  )
}

export default App
