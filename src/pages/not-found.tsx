import LinkCustom from "../components/common/custom-link";
import Icons from "../constants/icons";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-md text-center">
        <div className="flex justify-center mb-4">
          <Icons.TbError404 className="text-red-500 w-12 h-12" />
        </div>
        <h1 className="text-3xl font-bold text-red-600 mb-2">
          Không tìm thấy trang
        </h1>
        <p className="text-gray-600 mb-6">
          Trang bạn đang tìm kiếm không tồn tại.
        </p>
        <LinkCustom href="/login" label="Quay lại trang đăng nhập" />
      </div>
    </div>
  );
}
