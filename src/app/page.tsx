import Image from "next/image";

export default function BoardingPass() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-r from-orange-400 to-orange-500 p-6">
      <div className="relative bg-white rounded-2xl shadow-xl flex w-[900px] h-[280px] overflow-hidden">
        
        {/* QR Code Section */}
        <div className="flex items-center justify-center w-1/3 bg-gray-50 border-r border-dashed border-gray-300 p-6">
          <div className="w-32 h-32 bg-white border border-gray-200 rounded-lg flex items-center justify-center">
             <Image 
              src="/qr.jpg" 
              alt="QR Code" 
              width={120} 
              height={120}
              className="rounded"
            />
            
            {/* Opción 2: QR Code placeholder mientras no tengas la imagen */}
            <div className="w-24 h-24 bg-gray-900 rounded grid grid-cols-8 gap-px p-1">
              {Array.from({ length: 64 }).map((_, i) => (
                <div 
                  key={i} 
                  className={`w-full h-full ${
                    Math.random() > 0.5 ? 'bg-white' : 'bg-gray-900'
                  }`} 
                />
              ))}
            </div>
          </div>
        </div>

        {/* Main Content Section */}
        <div className="flex-1 flex flex-col justify-between p-6 bg-white">
          
          {/* Flight Route */}
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-600 text-sm font-medium">Mumbai,</p>
              <p className="text-gray-600 text-sm font-medium">India</p>
              <h1 className="text-gray-900 text-4xl font-bold tracking-wide">BOM</h1>
              <p className="text-gray-400 text-sm mt-1">Wed, July 27th</p>
              <p className="text-gray-400 text-sm">1:00 AM</p>
            </div>
            
            {/* Airplane Icon */}
            <div className="flex items-center space-x-3">
              <div className="border-t border-gray-300 w-16"></div>
              <div className="text-gray-400 text-xl">✈</div>
              <div className="border-t border-gray-300 w-16"></div>
            </div>
            
            <div className="text-right">
              <p className="text-gray-600 text-sm font-medium">Amsterdam,</p>
              <p className="text-gray-600 text-sm font-medium">Netherlands</p>
              <h1 className="text-gray-900 text-4xl font-bold tracking-wide">AMS</h1>
              <p className="text-gray-400 text-sm mt-1">Thu, July 27th</p>
              <p className="text-gray-400 text-sm">8:30 AM</p>
            </div>
          </div>

          {/* Flight Details */}
          <div className="grid grid-cols-5 gap-6 mt-8 text-sm">
            <div>
              <p className="text-gray-500 text-xs uppercase tracking-wide">Passenger</p>
              <p className="text-gray-900 font-semibold mt-1">Nikita Sharma</p>
            </div>
            <div>
              <p className="text-gray-500 text-xs uppercase tracking-wide">Seat</p>
              <p className="text-gray-900 font-semibold mt-1">4A</p>
            </div>
            <div>
              <p className="text-gray-500 text-xs uppercase tracking-wide">Terminal</p>
              <p className="text-gray-900 font-semibold mt-1">D</p>
            </div>
            <div>
              <p className="text-gray-500 text-xs uppercase tracking-wide">Gate</p>
              <p className="text-gray-900 font-semibold mt-1">32</p>
            </div>
            <div>
              <p className="text-gray-500 text-xs uppercase tracking-wide">Boarding</p>
              <p className="text-gray-900 font-bold text-base mt-1">12:40 PM</p>
            </div>
          </div>
        </div>

        {/* Right Side Tab */}
        <div className="w-16 bg-blue-900 flex flex-col items-center justify-center text-white relative">
          <div className="absolute top-1/4 transform -rotate-90 origin-center">
            <span className="text-xs font-medium tracking-widest whitespace-nowrap">Boarding Pass</span>
          </div>
          <div className="absolute bottom-1/4 transform -rotate-90 origin-center">
            <span className="text-xs font-bold tracking-widest whitespace-nowrap">JET AIRWAYS</span>
          </div>
          
          {/* Decorative airplane icon */}
          <div className="text-yellow-400 text-lg">
            ✈
          </div>
        </div>

        {/* Perforated Circles */}
        <div className="absolute -top-3 left-1/3 transform -translate-x-1/2 w-6 h-6 bg-orange-400 rounded-full"></div>
        <div className="absolute -bottom-3 left-1/3 transform -translate-x-1/2 w-6 h-6 bg-orange-400 rounded-full"></div>

      </div>
    </main>
  );
}