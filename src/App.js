import React, { useState } from 'react';
import './App.css';
import SearchComponent from './components/SearchComponent';
import ShowCourseComponent from './components/ShowCourseComponent';
import UserCartComponent from './components/UserCartComponent';

function App() {
  const [courses, setCourses] = useState([
    {
      id: 1,
      name: 'HW T-shirt',
      price: 499,
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW0kshpwngvCYrN8lA3oeF_rBPFAWaI6OJ5g&s'
    },
    {
      id: 2,
      name: 'HW Bag',
      price: 699,
      image:
        'https://i.pinimg.com/originals/b6/c2/ff/b6c2ff37674052b3d3b1f95a945beb5e.jpg'
    },
    {
      id: 3,
      name: 'HW Hoodie',
      price: 799,
      image:
        'https://m.media-amazon.com/images/I/51g90r7nYBL._AC_UY1100_.jpg'
    },

    /* --------------------- NEW ADDED ITEMS --------------------- */

    {
      id: 4,
      name: 'HW Coat',
      price: 1499,
      image:
        'https://m.media-amazon.com/images/I/814FegsClPL._AC_UY1100_.jpg'
    },
    {
      id: 5,
      name: 'HW Skirt',
      price: 599,
      image:
        'https://i.pinimg.com/736x/90/cf/47/90cf47d0d13534b4ad54cabe1b42985f.jpg'
    },
    {
      id: 6,
      name: 'HW Jeans',
      price: 899,
      image:
        'https://hips.hearstapps.com/vader-prod.s3.amazonaws.com/1736527960-untitled-3-67815035563fa.jpg?crop=0.774xw:0.830xh;0.111xw,0.0871xh&resize=980:*'
    },
    {
      id: 7,
      name: 'HW Dress',
      price: 1299,
      image:
        'https://i5.walmartimages.com/asr/19ac5dd1-9868-4fd8-a571-f9576e4f035a.18bb5dfb633b7ad1704bb3f591fcbba5.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF'
    },
    {
      id: 8,
      name: 'HW Shoes',
      price: 999,
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOQOnhJMAqpVzPYJLviZg9sPIhWuNioqjd9g&s'
    },
    {
      id: 9,
      name: 'HW Cap',
      price: 299,
      image:
        'https://thekawaiifactory.com/cdn/shop/files/Se6205be800a9476fb4551941763a5816n_800x.webp?v=1718671233'
    },
    {
      id: 10,
      name: 'HW Jacket',
      price: 1599,
      image:
        'https://wtflex.in/cdn/shop/products/greenfront.png?v=1742424567&width=1445'
    }

    /* ----------------------------------------------------------- */
  ]);

  const [cartCourses, setCartCourses] = useState([]);
  const [searchCourse, setSearchCourse] = useState('');

  const addCourseToCartFunction = (HWcourse) => {
    const alreadyCourses = cartCourses
      .find(item => item.product.id === HWcourse.id);
    if (alreadyCourses) {
      const latestCartUpdate = cartCourses.map(item =>
        item.product.id === HWcourse.id ? {
          ...item, quantity: item.quantity + 1
        }
          : item
      );
      setCartCourses(latestCartUpdate);
    } else {
      setCartCourses([...cartCourses, { product: HWcourse, quantity: 1 }]);
    }
  };

  const deleteCourseFromCartFunction = (HWCourse) => {
    const updatedCart = cartCourses
      .filter(item => item.product.id !== HWCourse.id);
    setCartCourses(updatedCart);
  };

  const totalAmountCalculationFunction = () => {
    return cartCourses
      .reduce((total, item) =>
        total + item.product.price * item.quantity, 0);
  };

  const courseSearchUserFunction = (event) => {
    setSearchCourse(event.target.value);
  };

  const filterCourseFunction = courses.filter((course) =>
    course.name.toLowerCase().includes(searchCourse.toLowerCase())
  );

  return (
    <div className="App">
      <SearchComponent searchCourse={searchCourse}
        courseSearchUserFunction={courseSearchUserFunction} />
      <main className="App-main">
        <ShowCourseComponent
          courses={courses}
          filterCourseFunction={filterCourseFunction}
          addCourseToCartFunction={addCourseToCartFunction}
        />

        <UserCartComponent
          cartCourses={cartCourses}
          deleteCourseFromCartFunction={deleteCourseFromCartFunction}
          totalAmountCalculationFunction={totalAmountCalculationFunction}
          setCartCourses={setCartCourses}
        />
      </main>
    </div>
  );
}

export default App;
