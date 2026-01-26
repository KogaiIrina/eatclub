'use client';

import { Deal } from "@/types";
import { getCurrentMelbourneTime, convertTo24Hour } from "@/lib/utils";
import { useState, useEffect } from "react";

interface Props {
  deal: Deal;
}

export default function DealTimeText({ deal }: Props) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const action = deal.dineIn ? "Arrive" : "Pick up";

  let text = `${action} anytime today`;

  if (mounted && deal.start && deal.end) {
    const currentTime = getCurrentMelbourneTime();
    const timeMatches = deal.start.match(/(am|pm)/i);
    const dealStartTime = timeMatches ? convertTo24Hour(deal.start) : deal.start;

    const isLate = currentTime > dealStartTime;

    if (isLate) {
      text = `${action} before ${deal.end}`;
    } else {
      text = `${action} between ${deal.start} and ${deal.end}`;
    }
  } else if (!mounted && deal.start && deal.end) {
    text = `${action} between ${deal.start} and ${deal.end}`;
  }

  return (
    <div className="text-xs font-medium opacity-90">
      {text}
    </div>
  );
}
