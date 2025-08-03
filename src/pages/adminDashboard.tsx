import { useEffect } from "react";
import { Card, CardHeader, CardBody } from "@heroui/card";
import { Button } from "@heroui/react";
import { Plus } from "react-feather";
import ProductTable from "../components/ProductTable";
import ModalAddProduct from "../components/ModalAddProduct";
// import { checkIsAdmin } from "../utils/auth";
import Layout from "@/pages/Layout";
export default function AdminDashboard() {
  // useEffect(() => {
  //   if (!checkIsAdmin()) {
  //     alert("Akses ditolak! Lu bukan admin 🤨");
  //     window.location.href = "/login";
  //   }
  // }, []);

  return (
    <Layout>
      <div className="min-h-screen mt-10 bg-gray-50 p-6">
        <Card className="max-w-5xl mx-auto shadow-md">
          <CardHeader className="flex items-center justify-between px-6 pt-6">
            <h2 className="text-xl font-bold text-gray-800">Dashboard Admin</h2>
            <ModalAddProduct></ModalAddProduct>
          </CardHeader>
          <CardBody className="px-6 pb-6">
            <ProductTable />
          </CardBody>
        </Card>
      </div>
    </Layout>
  );
}
