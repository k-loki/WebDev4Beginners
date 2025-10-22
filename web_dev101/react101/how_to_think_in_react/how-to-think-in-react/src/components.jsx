/* eslint-disable react/prop-types */
import "./components.css"



// export default export function searchBar() {
//     return (
//         <div className="searchBar">
//             <input type="text" placeholder="Search..." />
//             <input type="checkbox" />
//             <label>Only show products in stock</label>
//         </div>
//     );
// }


export function SearchBar() {
    return (
      <form>
        <div>
        <input type="text" placeholder="Search..." />
        </div>
        <label>
          <input type="checkbox" /> 
          Only show products in stock
        </label>
      </form>
    );
  }


// export export function ProductsCategory() {
//   return (
//     <div>
//       <b>Fruits</b>
//       <br />
//       <b>Veggies</b>
//     </div>
//   );
// }


export function ProductTable({ products }) {
  const rows = [];
  let lastCategory = null;

  products.forEach((product) => {
    if (product.category !== lastCategory) {
      rows.push(
        <ProductCategoryRow
          category={product.category}
          key={product.category} />
      );
    }
    rows.push(
      <ProductRow
        product={product}
        key={product.name} />
    );
    lastCategory = product.category;
  });

  return (
    <table className="product-table">
      <thead className="product-table-head">
        <tr>
          <th>Name</th>
          <th>Price</th>
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  );
}



export function ProductCategoryRow({ category }) {
  return (
      <tr className="product-row">
        <th>
          {category}
        </th>
      </tr>
  );
}

export function ProductRow({ product }) {
  const name = product.stocked ? product.name :
    <span style={{ color: 'red' }}>
      {product.name}
    </span>;

  return (
    <table className="product-row">
      <tbody>
        <tr>
          <td>{name}</td>
          <td>{product.price}</td>
        </tr>
      </tbody>
    </table>
  );
}

export function FilterableProductTable ({products}) {
  return (
    <>
      <SearchBar/>
      <table>
        <ProductTable products={products}/>
      </table>

    </>
  );
}