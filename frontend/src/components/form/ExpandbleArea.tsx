import React, { useState } from 'react';

interface ExpandableAreaProps {
  title: string;
  children: React.ReactNode;
}

const ExpandableArea: React.FC<ExpandableAreaProps> = ({ title, children }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="p-2">
      <div className="flex justify-between items-center w-full cursor-pointer border-y border-purple-100" onClick={toggleExpand}>
        <h4>{title}</h4>
        <span className="block">
          {isExpanded ? 'Collapse' : 'Expand'}
        </span>
      </div>
      {isExpanded && <div className="flex flex-col content-start">{children}</div>}
    </div>
  );
};

export default ExpandableArea;
