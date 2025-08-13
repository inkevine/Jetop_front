import React from 'react'
import { Award ,Activity} from 'lucide-react'

export const Perfomance = () => {
  return (
    <div>
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Top Performers */}
      <div className="bg-white rounded-xl shadow">
        {/* Header */}
        <div className="border-b p-4">
          <div className="flex items-center gap-2 text-lg font-semibold text-gray-900">
            <Award className="w-5 h-5 text-yellow-500" />
            Top Performing Airlines
          </div>
          <p className="text-sm text-gray-500">
            Highest rated airlines based on customer reviews
          </p>
        </div>

        <div className="p-4 space-y-4">
            <div
              className="flex items-center justify-between p-3 bg-green-50 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-sm font-bold text-green-700">
                   1
                </div>
                <div>
                  <p className="font-medium text-gray-900">CR9</p>
                  <p className="text-sm text-gray-600">
                    258 reviews
                  </p>
                </div>
              </div>
             
            </div>
        </div>
      </div>

      {/* Worst Performers */}
      <div className="bg-white rounded-xl shadow">
       
        <div className="border-b p-4">
          <div className="flex items-center gap-2 text-lg font-semibold text-gray-900">
            <Activity className="w-5 h-5 text-red-500" />
            Lowest Rated Airlines
          </div>
          <p className="text-sm text-gray-500">
            Airlines with the most negative feedback
          </p>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
         
            <div
            
              className="flex items-center justify-between p-3 bg-red-50 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-sm font-bold text-red-700">
                  1
                </div>
                <div>
                  <p className="font-medium text-gray-900">E120</p>
                  <p className="text-sm text-gray-600">
                    321 reviews
                  </p>
                </div>
              </div>
              
            </div>
        
        </div>
      </div>
    </div>
</div>
  )
}
