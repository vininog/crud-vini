import { CartsConstants } from "../constants/types";
import { CustomerCartDetails } from "@/types/cart";

type CartDetailsModalProps = {
  isOpen: boolean;
  isLoading: boolean;
  errorMessage: string;
  cartDetails: CustomerCartDetails | null;
  constants: CartsConstants;
  formatCurrency: (value: string) => string;
  onClose: () => void;
};

export default function CartDetailsModal({
  isOpen,
  isLoading,
  errorMessage,
  cartDetails,
  constants,
  formatCurrency,
  onClose,
}: CartDetailsModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="max-h-[85vh] w-full max-w-4xl overflow-auto rounded-xl bg-white p-4 shadow-lg md:p-6">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h3 className="text-lg font-bold text-black">
            {constants.modalTitle}
            {cartDetails ? ` - ${cartDetails.customerName}` : ""}
          </h3>

          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-black/15 px-3 py-1 text-sm font-semibold text-black"
          >
            {constants.close}
          </button>
        </div>

        {isLoading ? <p className="text-sm font-medium text-black">{constants.loadingDetails}</p> : null}

        {!isLoading && errorMessage ? <p className="text-sm font-medium text-red-700">{errorMessage}</p> : null}

        {!isLoading && !errorMessage && cartDetails ? (
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-1 gap-2 rounded-lg border border-black/10 p-3 text-sm text-black md:grid-cols-2">
              <p>
                <span className="font-semibold">{constants.customerId}:</span> {cartDetails.customerId}
              </p>
              <p>
                <span className="font-semibold">{constants.customerName}:</span> {cartDetails.customerName}
              </p>
              <p>
                <span className="font-semibold">{constants.totalItems}:</span> {cartDetails.totalItems}
              </p>
              <p>
                <span className="font-semibold">{constants.totalValue}:</span> {formatCurrency(cartDetails.totalValue)}
              </p>
            </div>

            <div className="overflow-auto rounded-xl border border-black/10">
              <table className="min-w-full border-collapse">
                <thead>
                  <tr className="bg-[#f0c609]/80 text-sm text-black">
                    <th className="px-3 py-2 text-center">ID</th>
                    <th className="px-3 py-2 text-center">Code</th>
                    <th className="px-3 py-2 text-center">Name</th>
                    <th className="px-3 py-2 text-center">Version</th>
                    <th className="px-3 py-2 text-center">{constants.quantity}</th>
                    <th className="px-3 py-2 text-center">{constants.unitValue}</th>
                    <th className="px-3 py-2 text-center">{constants.lineTotal}</th>
                  </tr>
                </thead>
                <tbody>
                  {cartDetails.items.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-3 py-4 text-center text-sm text-black">
                        {constants.noItemsInCart}
                      </td>
                    </tr>
                  ) : (
                    cartDetails.items.map((item, index) => (
                      <tr
                        key={`${item.productId}-${index}`}
                        className={`border-t border-black/10 text-sm text-black ${
                          index % 2 === 0 ? "bg-white" : "bg-gray-50"
                        }`}
                      >
                        <td className="px-3 py-2 text-center">{item.productId}</td>
                        <td className="px-3 py-2 text-center">{item.code}</td>
                        <td className="px-3 py-2 text-center">{item.name}</td>
                        <td className="px-3 py-2 text-center">{item.version}</td>
                        <td className="px-3 py-2 text-center">{item.quantity}</td>
                        <td className="px-3 py-2 text-center">{formatCurrency(item.unitValue)}</td>
                        <td className="px-3 py-2 text-center">{formatCurrency(item.lineTotal)}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
