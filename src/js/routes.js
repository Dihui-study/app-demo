
import HomePage from '../pages/home.vue';
import NotFoundPage from '../pages/404.vue';
import BankList from '../pages/bankList.vue';
import Details from '../pages/details.vue';

var routes = [
  {
    path: '/',
    component: HomePage,
  },
  {
    path: '/banklist',
    component: BankList,
  },
  {
    path: '/details',
    component: Details,
  },
  {
    path: '(.*)',
    component: NotFoundPage,
  },
];

export default routes;
