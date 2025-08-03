import { Button } from "@heroui/react";
import { Edit, Trash } from "react-feather";
import { format } from "date-fns";

interface Product {
  id: number;
  name: string;
  code: string;
  material: string;
  category?: string;
  price: number;
  topPrice?: number;
  bottomPrice?: number;
  stock: number;
  note?: string;
  image: string;
  createdAt: string;
}

const mockProducts: Product[] = [
  {
    id: 1,
    name: "Produk A",
    code: "A001",
    material: "Katun",
    category: "Kaos",
    price: 100000,
    topPrice: 120000,
    bottomPrice: 80000,
    stock: 10,
    note: "Limited Edition",
    image: "https://via.placeholder.com/60x60?text=A",
    createdAt: "2025-07-20T10:00:00Z",
  },
  {
    id: 2,
    name: "Produk B",
    code: "B002",
    material: "Polyester",
    price: 150000,
    stock: 5,
    image: "https://via.placeholder.com/60x60?text=B",
    createdAt: "2025-07-21T11:00:00Z",
  },
];

export default function ProductTable() {
  const handleEdit = (id: number) => {
    alert(`Edit produk ID: ${id}`);
  };

  const handleDelete = (id: number) => {
    const confirm = window.confirm("Yakin hapus produk ini?");
    if (confirm) alert(`Produk ID ${id} dihapus 😱`);
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-300 rounded-md overflow-hidden text-sm">
        <thead className="bg-gray-100 text-gray-700 font-semibold">
          <tr>
            <th className="px-4 py-3 text-left">Gambar</th>
            <th className="px-4 py-3 text-left">Nama</th>
            <th className="px-4 py-3 text-left">Kode</th>
            <th className="px-4 py-3 text-left">Bahan</th>
            <th className="px-4 py-3 text-left">Kategori</th>
            <th className="px-4 py-3 text-left">Harga</th>
            <th className="px-4 py-3 text-left">Atasan</th>
            <th className="px-4 py-3 text-left">Celana</th>
            <th className="px-4 py-3 text-left">Stok</th>
            <th className="px-4 py-3 text-left">Catatan</th>
            <th className="px-4 py-3 text-left">Dibuat</th>
            <th className="px-4 py-3 text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {mockProducts.map((product) => (
            <tr key={product.id} className="hover:bg-gray-50">
              <td className="px-4 py-3">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-12 h-12 object-cover rounded"
                />
              </td>
              <td className="px-4 py-3">{product.name}</td>
              <td className="px-4 py-3">{product.code}</td>
              <td className="px-4 py-3">{product.material}</td>
              <td className="px-4 py-3">{product.category || "-"}</td>
              <td className="px-4 py-3">
                Rp {product.price.toLocaleString("id-ID")}
              </td>
              <td className="px-4 py-3">
                {product.topPrice
                  ? `Rp ${product.topPrice.toLocaleString("id-ID")}`
                  : "-"}
              </td>
              <td className="px-4 py-3">
                {product.bottomPrice
                  ? `Rp ${product.bottomPrice.toLocaleString("id-ID")}`
                  : "-"}
              </td>
              <td className="px-4 py-3">{product.stock} pcs</td>
              <td className="px-4 py-3">{product.note || "-"}</td>
              <td className="px-4 py-3 text-gray-500">
                {format(new Date(product.createdAt), "dd MMM yyyy HH:mm")}
              </td>
              <td className="px-4 py-3 text-center space-x-2">
                <Button
                  size="sm"
                  onClick={() => handleEdit(product.id)}
                  variant="light"
                >
                  <Edit size={14} />
                </Button>
                <Button
                  size="sm"
                  onClick={() => handleDelete(product.id)}
                  color="danger"
                  variant="light"
                >
                  <Trash size={14} />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
