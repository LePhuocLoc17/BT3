import type React from "react";
import { useAppSelector, type AppDispatch } from "../../store/store";
import { useDispatch } from "react-redux";
import { useEffect, type ChangeEvent } from "react";
import {
  actChangeFilterBrands,
  actChangeFilterPrice,
  clearAllFilter,
  resetPagination,
} from "../../redux/features/products/productSlice";
import { useSearchParams } from "react-router-dom";
import { fetchAllBrands } from "../../redux/features/brands/brandSlice";

const Sidebar: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const brands = useAppSelector((state) => state.brandReducer.brands);
  const filterByBrands = useAppSelector(
    (state) => state.productReducer.filterByBrands
  );
  const filterPrice = useAppSelector(
    (state) => state.productReducer.filterPrice
  );
  const dispatch = useDispatch<AppDispatch>();

  const handleChangeBrands = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    const newFilterBrands = new Set([...filterByBrands]);
    if (newFilterBrands.has(value)) {
      newFilterBrands.delete(value);
    } else {
      newFilterBrands.add(value);
    }

    const newFilterBrandsArray = Array.from(newFilterBrands);
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set("brandId", newFilterBrandsArray.join(" "));
    setSearchParams(newSearchParams);
    dispatch(resetPagination());
    dispatch(actChangeFilterBrands(Array.from(newFilterBrands)));
  };

  const handleChangeFilterPrice = (event: ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value;
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set("price", value);
    setSearchParams(newSearchParams);
    dispatch(resetPagination());
    dispatch(actChangeFilterPrice(value));
  };

  const handleClearFilter = () => {
    setSearchParams([]);
    dispatch(resetPagination());
    dispatch(clearAllFilter());
  };

  useEffect(() => {
    dispatch(fetchAllBrands());
  }, [dispatch]);

  return (
    <aside className="col-span-1 self-start bg-white shadow-lg p-4 rounded-lg sticky top-16 overflow-y-auto">
      <h2 className="text-xl font-semibold mb-4">Filter by Brand</h2>
      <ul className="space-y-2 mb-4">
        {brands.map((brand) => (
          <li key={brand.id} className="flex items-center gap-2">
            <input
              type="checkbox"
              id={`${brand.id}`}
              value={brand.id}
              onChange={handleChangeBrands}
              checked={filterByBrands.includes(`${brand.id}`)}
              className="cursor-pointer"
            />
            <label
              htmlFor={`${brand.id}`}
              className="cursor-pointer select-none"
            >
              {brand.brandName}
            </label>
          </li>
        ))}
      </ul>

      <h2 className="text-xl font-semibold mb-2">Price Range</h2>
      <select
        className="w-full border p-2 rounded-lg cursor-pointer focus:ring-2 focus:ring-blue-500"
        value={filterPrice}
        onChange={handleChangeFilterPrice}
      >
        <option value="">Select Price Range</option>
        <option value="<200">&lt; $200</option>
        <option value="200-500">$200 - $500</option>
        <option value="500-1000">$500 - $1000</option>
        <option value=">1000">&gt; $1000</option>
      </select>

      <div>
        <button
          className="mt-4 w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
          onClick={handleClearFilter}
        >
          Clear Filter
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
