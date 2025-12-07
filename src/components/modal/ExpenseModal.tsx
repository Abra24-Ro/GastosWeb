import { Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { useBudget } from "../../hooks/useBudget";
import { ExpenseForm } from "./ExpenseForm";

export const ExpenseModal = () => {
  const { state, dispatch } = useBudget();

  const closeModal = () => dispatch({ type: "hide-modal" });
  const openModal = () => dispatch({ type: "show-modal" });

  return (
    <>
      {/* Floating Add Button */}
      <button
        onClick={openModal}
        className="fixed right-5 bottom-5 sm:right-6 sm:bottom-6 z-40
          w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-500 text-white
          flex items-center justify-center shadow-lg hover:shadow-xl
          hover:bg-emerald-600 active:scale-95 transition-all
          focus:outline-none focus:ring-4 focus:ring-emerald-500/40"
      >
        <svg
          className="w-7 h-7 sm:w-8 sm:h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.5}
            d="M12 4v16m8-8H4"
          />
        </svg>
      </button>

      {/* Modal */}
      <Transition appear show={state.showModal} as={Fragment}>
        <Dialog as="div" className="relative z-50" onClose={closeModal}>
          {/* Backdrop */}
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-200"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-150"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4">
              {/* Panel */}
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 translate-y-3 sm:translate-y-0 sm:scale-95"
                enterTo="opacity-100 translate-y-0 sm:scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 translate-y-0 sm:scale-100"
                leaveTo="opacity-0 translate-y-3 sm:translate-y-0 sm:scale-95"
              >
                <Dialog.Panel
                  className="w-full max-w-xl sm:max-w-2xl bg-white rounded-xl
                    shadow-2xl border border-zinc-200 overflow-hidden"
                >
                  {/* Header */}
                  <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-200">
                    <button
                      onClick={closeModal}
                      className="text-zinc-400 hover:text-zinc-600 transition-colors
                        focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded-lg p-1"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </div>

                  {/* Body */}
                  <div className="px-6 py-8">
                    <ExpenseForm />
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
};
