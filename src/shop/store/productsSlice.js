import { createSlice, createSelector } from '@reduxjs/toolkit';

const initialState = {
  items: [
    {
      id: 'p1',
      name: 'Porsche 911 Carrera',
      price: 114200,
      image: '/shop/646ED7CDD4DF4060A4823F3A9DB8DA22_97CB2E119D8749C19004EC939CD09E96_CZ25W01IX0010911-carrera-side.avif',
      description: 'The iconic Porsche 911 Carrera - timeless design meets cutting-edge performance with a 3.0L twin-turbocharged engine producing 379 horsepower.'
    },
    {
      id: 'p2',
      name: 'Porsche Cayenne',
      price: 79200,
      image: '/shop/CD4764533C824EF4AFD953F2CA0537A9_4DF7E0D5F2F8424F8BA2FB06447A4EB4_CY24J5BIX0010-cayenne-side.avif',
      description: 'Luxury SUV combining Porsche performance with everyday practicality. Features a 3.0L V6 turbo engine with 335 horsepower and premium interior.'
    },
    {
      id: 'p3',
      name: 'Porsche Panamera',
      price: 97200,
      image: '/shop/82470245156B451B8FD447D14D61BA0A_5B42C484DD0242CAA89FD781FC8DD834_panamera-model-intro.avif',
      description: 'Executive sedan with sports car dynamics. Powered by a 2.9L twin-turbo V6 engine delivering 325 horsepower and unmatched comfort.'
    },
    {
      id: 'p4',
      name: 'Porsche 718 Cayman',
      price: 68900,
      image: '/shop/filters-format(avif).avif',
      description: 'Mid-engine sports coupe with precise handling and exhilarating performance. 2.0L turbocharged engine with 300 horsepower.'
    },
    {
      id: 'p5',
      name: 'Porsche Macan',
      price: 60800,
      image: '/shop/B00DD6C0AEEF438A8F7385E58F343296_C41E726D6E3B4791B3B95B1971F72A97_macan-side.avif',
      description: 'Compact luxury SUV perfect for urban driving. Features a 2.0L turbo engine with 261 horsepower and advanced all-wheel drive.'
    },
    {
      id: 'p6',
      name: 'Porsche Taycan',
      price: 86800,
      image: '/shop/8BEAA9C5AB93489C8F2415AE4C9329F1_E6EBE63671454993B0EE5F266B68893B_TA24Q3BIX0011-taycan-front.avif',
      description: 'All-electric sports sedan with revolutionary performance. Dual-motor setup producing 402 horsepower and 0-60 in 3.8 seconds.'
    }
  ],
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {}
});

export const selectProducts = (state) => state.products.items;
export const selectProductById = (id) => createSelector(
  (state) => state.products.items,
  (items) => items.find(p => p.id === id)
);

export default productsSlice.reducer;
