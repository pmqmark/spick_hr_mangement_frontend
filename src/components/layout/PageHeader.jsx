import React from "react";

function PageHeader({ title, description, action }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

      {/* Title & Description */}
      <div>
        <h1 className="text-2xl font-bold text-[#111111]">
          {title} 
        </h1>

        {description && (
          <p className="mt-1 text-sm text-[#777777]">
            {description}
          </p>
        )}

      </div>

      {/* Action */}
      {action && (
        <div className="flex items-center gap-2">
          {action}
        </div>
      )}

    </div>
  );
}

export default PageHeader;