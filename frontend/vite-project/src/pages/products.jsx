import { useEffect, useState } from "react";
import { getProductsApi, getCategoriesApi } from "../util/api"; 
import { Spin, Pagination } from "antd";
import { Link } from "react-router-dom";

const Products = ({ category }) => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const limit = 6;

  useEffect(() => {
    if (category) setSelectedCategory(category);
  }, [category]);

  useEffect(() => {
    loadProducts();
  }, [page, selectedCategory]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategoriesApi();
        if (Array.isArray(data)) setCategories(data);
      } catch (e) {
        // ignore
      }
    };
    fetchCategories();
  }, []);

  const loadProducts = async () => {
    if (loading) return;
    setLoading(true);

    const data = await getProductsApi(page, limit, selectedCategory);

    setProducts(data.products || []);
    setTotalProducts(data.total || 0);

    setLoading(false);
  };

  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <h2 style={{ margin: 0 }}>
          Danh sách sản phẩm {selectedCategory && `(${categories.find(c=>c._id===selectedCategory)?.name || ""})`}
        </h2>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <select
            value={selectedCategory}
            onChange={(e) => { setSelectedCategory(e.target.value); setPage(1); }}
            style={{ padding: 8 }}
          >
            <option value="">Tất cả danh mục</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>
          <Link
            to="/products/create"
            style={{
              padding: "8px 16px",
              backgroundColor: "#1890ff",
              color: "white",
              textDecoration: "none",
              borderRadius: "4px",
            }}
          >
            + Thêm sản phẩm
          </Link>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, marginTop: 20 }}>
        {products.map((p) => (
          <div key={p._id} style={{ border: "1px solid #ddd", padding: 10 }}>
            <img src={p.image} alt={p.name} width="100%" />
            <h4>{p.name}</h4>
            <p>{p.price} VND</p>
            <p style={{ color: "#888" }}>Danh mục: {p?.category?.name || "-"}</p>
          </div>
        ))}
      </div>

      {loading && <Spin style={{ marginTop: 20 }} />}

      <div style={{ display: "flex", justifyContent: "right", marginTop: 20 }}>
        <Pagination
          current={page}
          pageSize={limit}
          total={totalProducts}
          onChange={(p) => setPage(p)}
        />
      </div>
    </div>
  );
};

export default Products;
