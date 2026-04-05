"use client";

export default function Loading() {
  return (
    <div className="animate-pulse">
      <div className="container mx-auto px-4 py-8 space-y-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="h-[100px] rounded-md bg-gray-500"></div>
          <div className="h-[100px] rounded-md bg-gray-500"></div>
          <div className="h-[100px] rounded-md bg-gray-500"></div>
        </div>
        <div className="h-[30px] rounded-md bg-gray-500"></div>
        <div className="flex gap-2 items-center">
          <div className="h-[30px] w-[150px] rounded-md bg-gray-500"></div>
          <div className="h-[30px] w-[150px] rounded-md bg-gray-500"></div>
        </div>
        <div className="grid gap-5">
          <div className="h-[100px] rounded-md bg-gray-500"></div>
          <div className="h-[100px] rounded-md bg-gray-500"></div>
        </div>

        <div>
          <div className="h-[200px] w-[200px] rounded-full bg-gray-500"></div>
        </div>
      </div>
    </div>
  );
}
