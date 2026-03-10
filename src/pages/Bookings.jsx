import { Plus, X } from 'lucide-react'
import React from 'react'
import { useNavigate } from 'react-router-dom'

function Bookings() {
  const navigate = useNavigate();

  return (
    <div>
        <div className="flex justify-between items-center mb-6">

        <div>
          <h1 className="text-2xl font-semibold text-[#2D2D2D]">
            Bookings
          </h1>

          <p className="text-gray-500 text-sm">
            Manage your bookings
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <input
            //   value={query}
            //   onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or email"
              className="px-3 py-2 rounded-lg border border-[#E8DFC9] w-64 focus:outline-none focus:border-[#C69C6D]"
            />
            {/* {query && (
              <button
                // onClick={() => setQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )} */}
          </div>

          <button
            // onClick={openCreateModal}
            onClick={()=>navigate("/add-booking")}
            className="flex items-center gap-2 bg-[#C69C6D] text-white px-4 py-2 rounded-lg hover:bg-[#b5895c]"
          >
            <Plus size={18} />
            Add Booking
          </button>
        </div>

      </div>
    </div>
  )
}

export default Bookings