<template>
  <div class="pagina-productos">
    <div class="banner">
      <h1>Bebidas</h1>
      <img src="https://img.freepik.com/vector-premium/serie-imagenes-diferentes-bebidas-incluyendo-azul-naranja-verde_889056-160733.jpg" alt="Bebidas" />
    </div>

    <div class="contenedor">
      <div class="productos">
        <Card
          v-for="(bebida, index) in bebidas"
          :key="'bebida-' + index"
          :producto="bebida"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Card from '../components/Card.vue'
  
      const bebidas= ref([
        {
          nombre: 'Variedad de Cervezas Frías',
          descripcion: 'Un refrigerador lleno con una amplia selección de cervezas embotelladas y enlatadas, incluyendo marcas populares como Stella Artois, Bud Light, Miller Lite, y otras cervezas artesanales o importadas, listas para disfrutar bien frías.',
          imagen: 'https://thumbs.dreamstime.com/b/refrigerador-de-cerveza-lleno-botellas-anheuserbusch-y-latas-saint-louis-estados-unidos-nevera-llena-234736888.jpg',
          precio: 8000
        },
        {
          nombre: 'Cava de Vinos Premium',
          descripcion: 'Una elegante cava o nevera de vinos, diseñada para almacenar botellas horizontalmente en estantes de madera. Contiene una variada selección de vinos tintos, blancos y espumosos, con diferentes etiquetas visibles que sugieren una colección de calidad, ideal para mantener los vinos a su temperatura óptima.',
          imagen: 'https://www.ambientecucinaweb.it/wp-content/uploads/sites/23/2022/09/IFA_cantina-vino_scaffalatura-perfetta.jpg',
          precio: 22000
        },
        {
          nombre: 'Whiskey',
          descripcion: 'Una botella de whisky escocés blended Grand Old Parr, envejecido 12 años, presentada junto a su distintiva caja dorada. Es conocido por su sabor suave y equilibrado, ideal para los amantes del whisky con tradición',
          imagen: 'https://i.pinimg.com/736x/fb/74/65/fb7465e18b7474333ff8cb94feb6ceec.jpg',
          precio: 25000
        },
        {
          nombre: 'Jugos Naturales',
          descripcion: 'Una vibrante colección de smoothies o batidos naturales, servidos en botellas de vidrio con asas y pajitas de colores. Los sabores incluyen kiwi, fresa, frutos rojos y mango. Están rodeados de frutas frescas como manzanas verdes, mango, fresas, kiwi, naranjas, toronjas y limas, resaltando su origen natural y saludable',
          imagen: 'https://amec.uy/images/thumb/800/500/6980191adfd1080eda0706e809a77f6e.jpg',
          precio: 9000
        },
        {
          nombre: 'Surtido de Gaseosas y Energéticas',
          descripcion: 'Un estante de supermercado bien abastecido con una amplia variedad de bebidas. Incluye bebidas energéticas Lucozade en diversos sabores y colores en la parte superior, seguida de diferentes tipos de Coca-Cola y Fanta en botellas de plástico en el medio. La parte inferior presenta Coca-Cola en latas, Sprite en botellas y latas, y bebidas San Pellegrino en latas, ofreciendo opciones para todos los gustos y tamaños',
          imagen: 'https://confirmado.com.ve/conf/conf-upload/uploads/2023/02/cu6.jpg',
          precio: 6000
        },
        {
          nombre: 'Cerveza Artesanal',
          descripcion: 'Una degustación de múltiples cervezas, presentada en ocho pequeños vasos dispuestos en una bandeja de madera. La selección incluye una variedad de estilos y colores, desde cervezas claras y doradas hasta ámbar, rojizas y oscuras (tipo stout o porter), ofreciendo una experiencia completa para explorar diferentes sabores de cerveza artesanal',
          imagen: 'https://www.losvinos.com.ar/wp-content/uploads/2019/09/cerveza-artesanal-1.jpg',
          precio: 10000
        }
      ])
</script>

<style scoped>
.pagina-productos {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #f4f4f4;
  padding-bottom: 3rem;
}


.banner img {
  width: 100%;
  height: 300px;
  object-fit: cover;
  display: block;
}

.banner h1 {
  margin-bottom: 0.5rem;
  margin-block: auto;
  text-align: center;  
}

.banner p {
  font-size: 1.1rem;
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.5;
}

.contenedor {
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 1rem;
}

.productos {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

@media (max-width: 992px) {
  .productos {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .productos {
    grid-template-columns: 1fr;
  }
}
</style>
