/* Carta de Sabor Celeste. Fuente: su tienda de Uber Eats (comprobada el 2/12/2026).
   Precios de la app: a confirmar con la carta de tienda. uy = receta uruguaya (lleva el sol). */
window.CARTA = [
  { id: 'pizzas', corto: 'Pizzas', nombre: 'Pizzas', nota: 'En placa, cortadas en porciones.', foto: 'pizza-margarita', platos: [
    ['pizza-faina', 'Pizza Fainá', 8.80, 'Mediana, único tamaño.', 1],
    ['pizza-margarita', 'Pizza Margarita', 9.40, 'Tomate, orégano y mozzarella.', 0, 'pizza-margarita'],
    ['pizza-pepperoni', 'Pizza de Pepperoni', 11.20, 'Tomate, orégano y mozzarella.', 0, 'pizza-pepperoni'],
    ['pizza-bacon', 'Pizza de Bacon', 11.20, 'Tomate, orégano y mozzarella.', 0, 'pizza-bacon'],
    ['pizza-atun', 'Pizza de Atún', 11.70, 'Tomate, orégano, mozzarella y pimiento.'],
    ['pizza-4-quesos', 'Pizza 4 Quesos', 11.70, 'Tomate y mezcla especial de quesos.'],
    ['pizza-pollo', 'Pizza de Pollo', 11.70, 'Tomate, champiñones, cebolla, pimientos, orégano y mozzarella.'],
    ['pizza-barbacoa', 'Pizza de Barbacoa', 11.70, 'Tomate, orégano y mozzarella.', 0, 'pizza-barbacoa'],
    ['pizza-tropical', 'Pizza Tropical', 11.70, 'Tomate, piña, jamón York y mozzarella.'],
    ['pizza-carbonara', 'Pizza a la Carbonara', 11.70, 'Bacon, cebolla fresca, salsa carbonara, champiñón y extra de mozzarella.'],
    ['pizza-vegetal', 'Pizza Vegetal', 12.70, 'Tomate, maíz, pimientos, olivas, champiñones, alcachofas y cebolla.'],
    ['pizza-marinera', 'Pizza a la Marinera', 12.70, 'Tomate, gambas, olivas negras, mejillones, anchoas, atún, orégano y mozzarella.'],
    ['pizza-mati', 'Pizza Mati', 13.70, 'Jamón del país, rodajas de tomate, olivas negras, queso de cabra y mozzarella.', 0, 'pizza-mati'],
    ['pizza-sin-gluten', 'Pizza sin gluten a tu gusto', 10.70, '']
  ]},
  { id: 'milanesas', corto: 'Milanesas', nombre: 'Milanesas y chivitos', nota: 'Con pan y patatas fritas.', foto: 'milanesa-napolitana', platos: [
    ['milanesa-napolitana', 'Milanesa a la Napolitana', 17.40, 'Salsa de tomate, jamón York, bacon, mozzarella, pan y patatas fritas.', 1, 'milanesa-napolitana'],
    ['milanesa-garza', 'Milanesa Garza', 17.40, 'Salsa de cheddar, cebolla caramelizada, bacon crispy, pan y patatas fritas.', 1],
    ['milanesa-bruno', 'Milanesa Bruno', 17.40, 'Salsa de tomate, queso de cabra, chorizo picante, cebolla caramelizada, pan y patatas fritas.', 1],
    ['milanesa-uyuyuy', 'Milanesa Uyuyuy', 18.40, 'Tomate a rodajas, queso brie, 2 huevos, pimientos del padrón, ralladura de queso azul, pan y patatas fritas.', 1],
    ['milanesa-a-tu-gusto', 'Milanesa a tu gusto', 14.40, 'Con pan y patatas fritas. Cada ingrediente, 1 €.', 1],
    ['chivito-canadiense', 'Chivito Canadiense Milanesa', 15.40, 'Lechuga, tomate, jamón, bacon, queso, huevo frito, lomito de pollo y patatas fritas.', 1],
    ['chivito-al-plato', 'Chivito al Plato', 17.40, 'Jamón, bacon, queso, huevo frito, lomito de ternera, patatas fritas, ensalada y ensaladilla rusa.', 1],
    ['choripan-milanesa', 'Choripán Milanesa', 10.90, 'Lechuga, tomate, chimichurri, mayonesa, patatas fritas, ensalada y ensaladilla rusa.', 1],
    ['hamburguesa-milanesa-pollo', 'Hamburguesa Milanesa de Pollo (200 g)', 14.40, 'Sobrasada, huevo frito, nueces, queso de cabra, miel y patatas fritas.'],
    ['hamburguesa-milanesa-ternera', 'Hamburguesa Milanesa de Ternera (200 g)', 14.40, 'Sobrasada, huevo frito, nueces, queso de cabra, miel y patatas fritas.']
  ]},
  { id: 'empanadas', corto: 'Empanadas', nombre: 'Empanadas de la casa', nota: 'Por unidad.', platos: [
    ['empanada-carne', 'Empanada de Carne', 4.80, '', 1],
    ['empanada-pollo', 'Empanada de Pollo', 4.60, '', 1],
    ['empanada-york-queso', 'Empanada de Jamón York y Queso', 4.50, '', 1],
    ['empanada-atun', 'Empanada de Atún', 4.50, '', 1],
    ['empanada-humita', 'Empanada Humita', 4.45, '', 1],
    ['empanada-cebolla-queso', 'Empanada de Cebolla y Queso', 4.45, '', 1]
  ]},
  { id: 'entrantes', corto: 'Entrantes', nombre: 'Entrantes', platos: [
    ['patatas-fritas', 'Patatas Fritas', 7.40, 'Patatas naturales.'],
    ['patatas-bravas', 'Patatas Bravas', 8.40, 'Salsa picante y alioli.'],
    ['patatas-cheddar', 'Patatas con Cheddar', 10.40, 'Salsa de cheddar y bacon crispy.'],
    ['tequenos', 'Tequeños de Mozzarella', 8.40, 'Con salsa tártara.'],
    ['croquetas-pollo', 'Croquetas de Pollo', 10.00, 'Caseras.'],
    ['stick-pollo', 'Stick de Pollo', 9.00, 'Con salsa tártara.'],
    ['alitas', 'Alitas de Pollo', 8.00, 'Con salsa barbacoa.'],
    ['nachos', 'Nachos (ración XL)', 13.50, 'Queso cheddar, pico de gallo, guacamole y carne desmechada.'],
    ['provolone', 'Queso Provolone', 11.00, 'Con patatas fritas y pan. A tu gusto: sobrasada, roquefort, bacon o pepperoni.', 1],
    ['alcachofa', 'Corazón de Alcachofa', 10.70, 'A la andaluza.']
  ]},
  { id: 'bikinis', corto: 'Bikinis', nombre: 'Bikinis especiales', nota: '30 × 30 cm.', platos: [
    ['bikini-clasico', 'Bikini Clásico', 10.00, 'Jamón y mozzarella.'],
    ['bikini-leonidas', 'Bikini Leonidas', 11.50, 'Jamón, mozzarella, tomate natural, orégano y olivas.'],
    ['bikini-tropical', 'Bikini Tropical', 11.50, 'Jamón, mozzarella y piña.'],
    ['bikini-sabor', 'Bikini Sabor', 13.50, 'Pollo, jamón, queso, pimiento, aceitunas, mozzarella y salsa rosa.']
  ]},
  { id: 'ensaladas', corto: 'Ensaladas', nombre: 'Ensaladas', platos: [
    ['ensalada-pollo', 'Ensalada de Pollo', 9.70, 'Lechugas variadas, pollo, manzana verde, tomate, nueces y salsa rosa.'],
    ['ensalada-brie', 'Ensalada Brie', 10.40, 'Lechugas variadas, queso brie rebozado, pimientos, olivas y vinagreta de frutos del bosque.']
  ]},
  { id: 'bebidas', corto: 'Bebidas', nombre: 'Bebidas', platos: [
    ['coca-cola', 'Coca-Cola', 2.00, 'Lata.'],
    ['coca-cola-zero', 'Coca-Cola Zero', 2.00, 'Lata.'],
    ['fanta-naranja', 'Fanta de Naranja', 2.00, 'Lata.'],
    ['fanta-limon', 'Fanta de Limón', 2.00, 'Lata.'],
    ['aquarius', 'Aquarius de Limón', 2.00, 'Lata.'],
    ['sprite', 'Sprite', 2.00, 'Lata.'],
    ['fuztea', 'Fuze Tea', 2.20, 'Lata.'],
    ['agua', 'Agua', 1.00, ''],
    ['estrella-damm', 'Cerveza Estrella Damm', 2.00, 'Lata.'],
    ['free-damm', 'Cerveza Free Damm 0,0', 2.00, 'Lata.'],
    ['lambrusco', 'Vino Lambrusco', 7.80, 'Botella.']
  ]}
];
