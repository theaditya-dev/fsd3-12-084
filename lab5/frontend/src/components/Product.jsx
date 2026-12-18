const Product = ({ title, thumbnail, price, rating, description }) => {
  return (
    <article className="product-card">
      <img className="product-image" src={thumbnail} alt={title} />
      <div className="product-details">
        <div className="product-heading">
          <h2>{title}</h2>
          <span className="product-rating">★    {rating}</span>
        </div>
        <p className="product-description">{description}</p>
        <div className="product-footer">
          <span className="product-price">${price}</span>
          <button type="button">Add to Cart</button>
        </div>
      </div>
    </article>
  );
};

export default Product;