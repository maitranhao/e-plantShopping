import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './ProductList.css';

function ProductList() {
  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  const plantsArray = [
    {
      category: "Air Purifying Plants",
      plants: [
        { name: "Snake Plant", image: "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg", description: "Produces oxygen at night.", cost: "$15" },
        { name: "Spider Plant", image: "https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg", description: "Filters indoor pollutants.", cost: "$12" },
        { name: "Peace Lily", image: "https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lily-4269365_1280.jpg", description: "Removes mold spores.", cost: "$18" },
        { name: "Boston Fern", image: "https://cdn.pixabay.com/photo/2020/04/30/19/52/boston-fern-5114414_1280.jpg", description: "Adds humidity inside.", cost: "$14" },
        { name: "Rubber Plant", image: "https://cdn.pixabay.com/photo/2020/02/15/11/49/flower-4850729_1280.jpg", description: "Cleans air toxins.", cost: "$22" },
        { name: "Aloe Vera", image: "https://cdn.pixabay.com/photo/2018/04/02/09/10/aloe-vera-3283340_1280.jpg", description: "Purifies air and heals skin.", cost: "$10" }
      ]
    },
    {
      category: "Aromatic Fragrant Plants",
      plants: [
        { name: "Lavender", image: "https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?w=500", description: "Calming scent for sleep.", cost: "$18" },
        { name: "Jasmine", image: "https://images.unsplash.com/photo-1592729845727-2952288f83e3?w=500", description: "Sweet, exotic fragrance.", cost: "$20" },
        { name: "Rosemary", image: "https://cdn.pixabay.com/photo/2019/10/11/07/12/rosemary-4541241_1280.jpg", description: "Invigorating herb fragrance.", cost: "$15" },
        { name: "Mint", image: "https://cdn.pixabay.com/photo/2016/01/26/18/16/mint-1163013_1280.jpg", description: "Refreshing natural scent.", cost: "$11" },
        { name: "Eucalyptus", image: "https://cdn.pixabay.com/photo/2016/11/29/03/53/eucalyptus-1867169_1280.jpg", description: "Clean spa-like aroma.", cost: "$24" },
        { name: "Gardenia", image: "https://cdn.pixabay.com/photo/2018/05/16/18/16/flower-3406627_1280.jpg", description: "Rich floral scent.", cost: "$25" }
      ]
    },
    {
      category: "Medicinal Plants",
      plants: [
        { name: "Echinacea", image: "https://cdn.pixabay.com/photo/2014/12/03/22/01/echinacea-555883_1280.jpg", description: "Boosts immune system.", cost: "$16" },
        { name: "Peppermint", image: "https://cdn.pixabay.com/photo/2017/07/12/08/04/peppermint-2496181_1280.jpg", description: "Helps digestion.", cost: "$13" },
        { name: "Lemon Balm", image: "https://cdn.pixabay.com/photo/2017/05/23/16/53/lemon-balm-2337774_1280.jpg", description: "Reduces stress & anxiety.", cost: "$14" },
        { name: "Chamomile", image: "https://cdn.pixabay.com/photo/2016/08/11/08/33/chamomile-1585043_1280.jpg", description: "Promotes relaxation.", cost: "$12" },
        { name: "Calendula", image: "https://cdn.pixabay.com/photo/2019/07/12/08/59/calendula-4332352_1280.jpg", description: "Soothes skin irritation.", cost: "$11" },
        { name: "Thyme", image: "https://cdn.pixabay.com/photo/2017/06/18/19/22/thyme-2416892_1280.jpg", description: "Supports respiratory system.", cost: "$10" }
      ]
    },
    {
      category: "Low Maintenance Plants",
      plants: [
        { name: "ZZ Plant", image: "https://cdn.pixabay.com/photo/2020/05/04/18/06/zz-plant-5130103_1280.jpg", description: "Thrives in low light.", cost: "$25" },
        { name: "Pothos", image: "https://cdn.pixabay.com/photo/2018/11/15/10/32/pothos-3817029_1280.jpg", description: "Hardy trailing vine.", cost: "$12" },
        { name: "Jade Plant", image: "https://cdn.pixabay.com/photo/2016/11/21/16/06/succulent-1846153_1280.jpg", description: "Requires minimal water.", cost: "$15" },
        { name: "Cast Iron Plant", image: "https://cdn.pixabay.com/photo/2020/03/09/17/39/aspidistra-4916462_1280.jpg", description: "Extremely resilient.", cost: "$28" },
        { name: "Succulent Trio", image: "https://cdn.pixabay.com/photo/2016/09/02/18/38/succulent-1640032_1280.jpg", description: "Easy care succulents.", cost: "$18" },
        { name: "Bamboo Palm", image: "https://cdn.pixabay.com/photo/2018/02/08/11/09/bamboo-palm-3139223_1280.jpg", description: "Tolerates shade well.", cost: "$22" }
      ]
    },
    {
      category: "Culinary Herbs",
      plants: [
        { name: "Basil", image: "https://cdn.pixabay.com/photo/2016/07/22/16/32/basil-1535222_1280.jpg", description: "Fresh cooking herb.", cost: "$9" },
        { name: "Oregano", image: "https://cdn.pixabay.com/photo/2015/05/26/17/40/oregano-785183_1280.jpg", description: "Essential Italian herb.", cost: "$8" },
        { name: "Parsley", image: "https://cdn.pixabay.com/photo/2016/04/13/21/33/parsley-1327736_1280.jpg", description: "Nutrient-rich garnish.", cost: "$7" },
        { name: "Cilantro", image: "https://cdn.pixabay.com/photo/2017/08/21/15/51/coriander-2665809_1280.jpg", description: "Flavorful fresh herb.", cost: "$8" },
        { name: "Sage", image: "https://cdn.pixabay.com/photo/2016/06/08/19/31/sage-1444498_1280.jpg", description: "Aromatic savory herb.", cost: "$10" },
        { name: "Chives", image: "https://cdn.pixabay.com/photo/2016/05/18/16/03/chives-1400810_1280.jpg", description: "Mild onion flavor.", cost: "$7" }
      ]
    },
    {
      category: "Insect Repellent Plants",
      plants: [
        { name: "Marigold", image: "https://cdn.pixabay.com/photo/2018/07/20/14/00/marigold-3550700_1280.jpg", description: "Repels garden pests.", cost: "$11" },
        { name: "Citronella", image: "https://cdn.pixabay.com/photo/2017/07/11/17/48/geranium-2494443_1280.jpg", description: "Natural mosquito repellent.", cost: "$14" },
        { name: "Catnip", image: "https://cdn.pixabay.com/photo/2015/06/03/13/26/catnip-796336_1280.jpg", description: "Deters mosquitoes and bugs.", cost: "$10" },
        { name: "Lemongrass", image: "https://cdn.pixabay.com/photo/2018/02/16/09/35/lemongrass-3157262_1280.jpg", description: "Citrus scent repels pests.", cost: "$12" },
        { name: "Petunia", image: "https://cdn.pixabay.com/photo/2017/05/08/13/15/petunias-2295325_1280.jpg", description: "Repels aphids and hornworms.", cost: "$13" },
        { name: "Floss Flower", image: "https://cdn.pixabay.com/photo/2018/08/08/14/01/ageratum-3592237_1280.jpg", description: "Produces bug-repelling coumarin.", cost: "$15" }
      ]
    }
  ];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prevState) => ({ ...prevState, [plant.name]: true }));
  };

  return (
    <div>
      <nav className="navbar">
        <div className="logo" onClick={() => setShowCart(false)}>Paradise Nursery</div>
        <div className="cart-icon" onClick={() => setShowCart(true)}>
          🛒 <span className="cart-count">{totalQuantity}</span>
        </div>
      </nav>

      {!showCart ? (
        <div className="product-grid">
          {plantsArray.map((categoryObj, index) => (
            <div key={index}>
              <h2>{categoryObj.category}</h2>
              <div className="plants-list">
                {categoryObj.plants.map((plant, pIndex) => (
                  <div className="plant-card" key={pIndex}>
                    <img src={plant.image} alt={plant.name} />
                    <h3>{plant.name}</h3>
                    <p>{plant.description}</p>
                    <p>{plant.cost}</p>
                    <button
                      disabled={addedToCart[plant.name] || cartItems.some(item => item.name === plant.name)}
                      onClick={() => handleAddToCart(plant)}
                    >
                      {addedToCart[plant.name] || cartItems.some(item => item.name === plant.name) ? "Added to Cart" : "Add to Cart"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      )}
    </div>
  );
}

export default ProductList;
