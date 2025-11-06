import { useState } from "react";
import "./InputSearch.css";
import { IoSearch } from "react-icons/io5";
import { useProducts } from "../../../Hooks/useProducts";
import { Search_Item } from "../../../types/Types";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const InputSearch = () => {
  const { products, isLoading, error } = useProducts();
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [showSearchResults, setShowSearchResults] = useState<boolean>(false);
  const { t } = useTranslation();

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newSearchTerm = event.target.value;
    setSearchTerm(newSearchTerm);
    setShowSearchResults(newSearchTerm.trim() !== "");
  };

  const handleInputFocus = () => {
    if (
      searchTerm.trim() !== "" &&
      Array.isArray(products) &&
      products.length > 0
    ) {
      setShowSearchResults(true);
    }
  };

  const handleInputBlur = () => {
    setTimeout(() => {
      setShowSearchResults(false);
    }, 400);
  };

  if (isLoading) {
    return <p>{t("loading")}</p>;
  }

  if (error) {
    return <p>{t("error")}</p>;
  }

  if (!Array.isArray(products)) {
    return <p>{t("no_products")}</p>;
  }

  const filteredItems = products.filter(
    (item: Search_Item) =>
      item &&
      typeof item.name === "string" &&
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderProductItem = (item: Search_Item) => (
    <Link
      key={item.id}
      to={`/Producrt/${item.id}`}
      onClick={() => window.scrollTo(0, 0)}
    >
      <li>{item.name}</li>
    </Link>
  );

  return (
    <div className="input-search">
      <div className="search-container">
        <input
          type="text"
          value={searchTerm}
          placeholder={t("search_names")}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          onBlur={handleInputBlur}
        />
        <div className="search-icon">
          <IoSearch />
        </div>
      </div>
      <div>
        {showSearchResults && (
          <ul className="search-results">
            {searchTerm && filteredItems.length === 0 ? (
              <li>{t("no_products_found", { searchTerm })}</li>
            ) : (
              filteredItems.map(renderProductItem)
            )}
          </ul>
        )}
      </div>
    </div>
  );
};

export default InputSearch;
