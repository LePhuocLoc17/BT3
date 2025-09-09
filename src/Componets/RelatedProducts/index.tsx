import type React from "react";
import ProductCard from "../ProductCard";
import type { Iproduct } from "../../redux/features/products/productSlice";
type IProps = {
  relatedProducts: Iproduct[];
};
const RelatedProducts: React.FC<IProps> = ({ relatedProducts }) => {
  return (
    <div className="col-span-2 mt-12">
      <h2 className="text-2xl font-semibold mb-4">Related Products</h2>
      <div className="gird gird-cols-4 gap-6">
        {relatedProducts.map((product) => (
          <ProductCard product={product} key={product.id} />
        ))}
      </div>
    </div>
  );
};
export default RelatedProducts;
