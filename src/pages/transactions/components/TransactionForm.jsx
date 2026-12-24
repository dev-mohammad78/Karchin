import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FiX } from "react-icons/fi";

// Define validation rules for transaction fields
const transactionSchema = z.object({
  title: z.string().trim().min(1, "عنوان تراکنش الزامی است"),
  amount: z.coerce.number().positive("مبلغ باید بیشتر از صفر باشد"),
  type: z.enum(["income", "expense"]),
  category: z.string().min(1, "انتخاب دسته‌بندی الزامی است"),
});

/**
 * TransactionForm component.
 * Provides a validated form for creating and editing transactions.
 */
function TransactionForm({ onClose, onSubmit, initialData }) {
  // Initialize form handling and Zod validation
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      title: "",
      amount: "",
      type: "expense",
      category: "",
    },
  });

  // Populate the form when editing an existing transaction
  useEffect(() => {
    if (initialData) {
      reset({
        title: initialData.title,
        amount: initialData.amount,
        type: initialData.type,
        category: initialData.category,
      });
    } else {
      reset({
        title: "",
        amount: "",
        type: "expense",
        category: "",
      });
    }
  }, [initialData, reset]);

  // Submit validated transaction data to the parent component
  function submitTransaction(data) {
    onSubmit(data);
  }

  const isEditing = Boolean(initialData);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-2xl border border-border bg-surface p-5 shadow-xl sm:p-6">
        {/* Form Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-foreground">
              {isEditing ? "ویرایش تراکنش" : "ثبت تراکنش جدید"}
            </h2>
            <p className="mt-1 text-xs text-muted">
              اطلاعات درآمد یا هزینه خود را وارد کنید.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-muted transition-colors hover:bg-surface-secondary hover:text-foreground"
            aria-label="بستن فرم"
          >
            <FiX size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit(submitTransaction)} className="space-y-5">
          {/* Transaction Type */}
          <div>
            <label className="mb-2 block text-sm font-medium text-foreground">
              نوع تراکنش
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="cursor-pointer">
                <input
                  type="radio"
                  value="income"
                  {...register("type")}
                  className="peer sr-only"
                />
                <span className="block rounded-xl border border-border p-3 text-center text-sm text-muted transition-colors peer-checked:border-success peer-checked:bg-success/10 peer-checked:text-success">
                  درآمد
                </span>
              </label>

              <label className="cursor-pointer">
                <input
                  type="radio"
                  value="expense"
                  {...register("type")}
                  className="peer sr-only"
                />
                <span className="block rounded-xl border border-border p-3 text-center text-sm text-muted transition-colors peer-checked:border-danger peer-checked:bg-danger/10 peer-checked:text-danger">
                  هزینه
                </span>
              </label>
            </div>
          </div>

          {/* Transaction Title */}
          <div>
            <label className="mb-2 block text-sm font-medium text-foreground">
              عنوان تراکنش
            </label>

            <input
              {...register("title")}
              placeholder="مثلاً خرید مواد غذایی"
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-primary"
            />

            {errors.title && (
              <p className="mt-1 text-xs text-danger">{errors.title.message}</p>
            )}
          </div>

          {/* Amount */}
          <div>
            <label className="mb-2 block text-sm font-medium text-foreground">
              مبلغ (تومان)
            </label>

            <input
              type="number"
              min="1"
              step="any"
              {...register("amount")}
              placeholder="مثلاً ۵۰۰۰۰۰"
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-primary"
            />

            {errors.amount && (
              <p className="mt-1 text-xs text-danger">
                {errors.amount.message}
              </p>
            )}
          </div>

          {/* Category */}
          <div>
            <label className="mb-2 block text-sm font-medium text-foreground">
              دسته‌بندی
            </label>

            <select
              {...register("category")}
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
            >
              <option value="">انتخاب دسته‌بندی</option>
              <option value="خوراک">خوراک</option>
              <option value="حمل‌ونقل">حمل‌ونقل</option>
              <option value="قبوض">قبوض</option>
              <option value="حقوق">حقوق</option>
              <option value="خرید">خرید</option>
              <option value="سایر">سایر</option>
            </select>

            {errors.category && (
              <p className="mt-1 text-xs text-danger">
                {errors.category.message}
              </p>
            )}
          </div>

          {/* Form Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-border px-4 py-3 text-sm font-medium text-muted transition-colors hover:bg-surface-secondary"
            >
              انصراف
            </button>

            <button
              type="submit"
              className="flex-1 rounded-xl bg-primary px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-primary/90"
            >
              {isEditing ? "ذخیره تغییرات" : "ثبت تراکنش"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TransactionForm;
