"use client";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
  useDisclosure,
  Textarea,
} from "@heroui/react";
import { useState } from "react";
import { createProduct } from "@/api/adminDashboard";
type ProductForm = {
  name: string;

  bottomPrice: number;
  topPrice: number;
  stock: string;
  note: string;
  imageUrl: string;
  imageFile: File | null;
};

export default function AddProductModal() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [form, setForm] = useState<ProductForm>({
    name: "",
    bottomPrice: 0,
    topPrice: 0,
    stock: "",
    note: "",
    imageUrl: "",
    imageFile: null,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((prev) => ({
        ...prev,
        imageUrl: reader.result as string,
        imageFile: file,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async () => {
    const payload = { ...form };
    payload.imageFile = null;

    try {
      const res = await createProduct(payload);

      console.log("Product submitted:", payload);
      onOpenChange(); // Close modal
    } catch (error) {
      console.error("Failed to submit product:", error);
    }
  };

  return (
    <>
      <Button color="primary" onPress={onOpen}>
        Tambah Produk
      </Button>

      <Modal
        isOpen={isOpen}
        placement="top-center"
        className="mt-10"
        onOpenChange={onOpenChange}
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="text-xl font-bold">
                Tambah Produk
              </ModalHeader>
              <ModalBody className="grid grid-cols-2 gap-4">
                <Input
                  label="Nama Produk"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Contoh: Sabun Mandi"
                  variant="bordered"
                  required
                />

                <Input
                  label="Harga Atasan"
                  name="topPrice"
                  value={form.topPrice.toString()}
                  onChange={handleChange}
                  type="number"
                  placeholder="Contoh: 10000"
                  variant="bordered"
                  required
                  min={0}
                />
                <Input
                  label="Harga Celana"
                  name="bottomPrice"
                  value={form.bottomPrice.toString()}
                  onChange={handleChange}
                  type="number"
                  placeholder="Contoh: 12000"
                  variant="bordered"
                  required
                  min={0}
                />
                <Input
                  label="Stok"
                  name="stock"
                  value={form.stock}
                  onChange={handleChange}
                  type="number"
                  placeholder="Contoh: 50"
                  variant="bordered"
                  required
                  min={0}
                />
                <div className="col-span-2 flex flex-col gap-1">
                  <label className="text-sm font-medium text-gray-700">
                    Gambar Produk
                  </label>
                  <Button
                    as="label"
                    variant="bordered"
                    className="w-full justify-start"
                  >
                    {form.imageFile ? form.imageFile.name : "Pilih Gambar"}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </Button>
                  {form.imageUrl && (
                    <img
                      src={form.imageUrl}
                      alt={`Preview: ${form.name || "Gambar Produk"}`}
                      className="mt-2 h-32 w-32 object-cover rounded border"
                    />
                  )}
                </div>
                <div className="col-span-2">
                  <Textarea
                    label="Catatan"
                    name="note"
                    value={form.note}
                    onChange={handleChange}
                    placeholder="Contoh: Barang baru / diskon"
                    variant="bordered"
                  />
                </div>
              </ModalBody>
              <ModalFooter>
                <Button color="danger" variant="flat" onPress={onClose}>
                  Batal
                </Button>
                <Button color="primary" onPress={handleSubmit}>
                  Simpan
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}
