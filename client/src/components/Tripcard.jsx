import React from "react";
import ExternalLink from "./ExternalLink";

function TripCard({ trip, onTagClick }) {
  const mainPhoto = trip.photos[0];
  const smallPhotos = trip.photos.slice(1, 4);
  const shortDescription = trip.description.slice(0, 100);

  return (
    <div className="flex flex-col md:flex-row gap-6">
      {/* รูปใหญ่ 1 รูป */}
      <img
        src={mainPhoto}
        alt={trip.title}
        className="w-full md:w-80 h-56 object-cover rounded-3xl"
      />

      {/* รายละเอียดด้านขวา */}
      <div className="flex-1">
        {/* ชื่อสถานที่ท่องเที่ยว (ส่งข้อความผ่าน prop text) */}
        <ExternalLink
          href={trip.url}
          text={trip.title}
          className="text-xl font-bold text-gray-800 hover:text-sky-600"
        />

        {/* รายละเอียดไม่เกิน 100 ตัวอักษร */}
        <p className="text-gray-500 text-sm mt-2">{shortDescription} ...</p>

        {/* ปุ่มอ่านต่อ (ใช้ซ้ำตามหลัก DRY โดยส่งข้อความผ่าน prop text) */}
        <ExternalLink
          href={trip.url}
          text="อ่านต่อ"
          className="text-sky-500 underline text-sm block mt-1"
        />

        {/* หมวดหมู่ */}
        <div className="flex flex-wrap gap-2 text-sm text-gray-500 mt-2">
          <span>หมวด</span>
          {trip.tags.map((tag, index) => (
            <span
              key={index}
              onClick={() => onTagClick(tag)}
              className="underline cursor-pointer hover:text-gray-800"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* รูปเล็ก 3 รูป */}
        <div className="flex gap-4 mt-4">
          {smallPhotos.map((photo, index) => (
            <img
              key={index}
              src={photo}
              alt="ภาพประกอบ"
              className="w-24 h-24 object-cover rounded-xl"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default TripCard;
