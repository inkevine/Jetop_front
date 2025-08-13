import React from "react";
import { Users, Star, ThumbsUp, ThumbsDown } from "lucide-react";

export const Stats = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
     
      <div className="bg-white rounded-2xl shadow p-15">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Total Reviews</p>
            <p className="text-3xl font-bold text-gray-900">23171</p>
          </div>
          <Users className="w-8 h-8 text-blue-500" />
        </div>
      </div>

  
      <div className="bg-white rounded-2xl shadow p-15">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-900">Average Rating</p>
            <div className="flex items-center gap-2">
              <p className="text-3xl font-bold text-gray-900">3.03</p>
              <div className="flex">
                <Star/>
              </div>
            </div>
          </div>
          <Star className="w-8 h-8 text-yellow-500" />
        </div>
      </div>


      <div className="bg-white rounded-2xl shadow p-15">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Positive Reviews</p>
            <p className="text-3xl font-bold text-gray-900">
              46%
            </p>
          </div>
          <ThumbsUp className="w-8 h-8 text-green-500" />
        </div>
      </div>


      <div className="bg-white rounded-2xl shadow p-15">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Negative Reviews</p>
            <p className="text-3xl font-bold text-gray-900">
              54%
            </p>
          </div>
          <ThumbsDown className="w-8 h-8 text-red-500" />
        </div>
      </div>
    </div>
  );
};
