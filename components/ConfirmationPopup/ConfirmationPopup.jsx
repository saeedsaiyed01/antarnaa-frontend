import React from "react";

const ConfirmationPopup = ({ formData : {time , number  , date }, open,  onClose}) => {


  if (!open) return null;

  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 px-8">
      <div className="relative bg-white bg-opacity-90 p-6 rounded-xl shadow-xl max-w-md w-full mx-4 max-h-screenr">
        <button
          className="absolute top-3 right-3 text-xl text-gray-600 hover:text-red-600"
          onClick={onClose}
          aria-label="Close"
        >
          ✕
        </button>
        <div  className="my-4 flex flex-col items-center">
          <img src="/greenTick.svg" alt="" className="h-16 w-16" />
          <h1 className="font-semibold my-4">Your Call Has been Scheduled</h1>
          <div className="text-green-800 text-sm font-semibold text-center">
            <p>{time || '4:00 PM - 4:30 PM'}</p>
            <p>
            {date || '12 May, 2025'}
            </p>
          </div>
          <p className="text-xs my-2 text-center text-gray-500">
            A confirmation message has been sent to
            <br/>
             you on {(number || '8922672627').slice(0, 4) + "X".repeat(6)}

          </p>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationPopup;
