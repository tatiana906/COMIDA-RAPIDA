import Presentacion from '../components/Presentacion.vue';
import Hamburguesas from '../components/Hamburguesas.vue';
import PerrosSalchipapas from '../components/PerrosSalchipapas.vue';
import Bebidas from '../components/Bebidas.vue';
import ComidasExtras from '../components/ComidasExtras.vue';
import Menu from '../components/Menu.vue';
import { createRouter, createWebHashHistory } from 'vue-router';

const routes = [
    {path: '/', component: Presentacion},
    {path: '/hamburguesas', component: Hamburguesas},
    {path: '/perros-salchipapas', component: PerrosSalchipapas},
    {path: '/bebidas', component: Bebidas},
    {path: '/comidas-extras', component: ComidasExtras},
    {path: '/menu', component: Menu}
]

export const router = createRouter({
    history: createWebHashHistory(),
    routes
})