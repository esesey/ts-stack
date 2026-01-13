"use client";

import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

export const TimerCaption = ({ resend }: { resend: () => void }) => {
  const [timeToResend, setTimeToResend] = useState(60);
  const handleResend = () => {
    resend();
    setTimeToResend(60);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (timeToResend > 0) setTimeToResend(timeToResend - 1);
    }, 1000);
    return () => clearTimeout(timer);
  }, [timeToResend]);
  return timeToResend > 0 ? (
    <div className="whitespace-nowrap text-center text-[0.75rem] font-[400] leading-[1.2] text-neutral-600">
      Повторно отправить код можно через{" "}
      <span className="font-[500]">
        {timeToResend < 10 ? `0${timeToResend}` : timeToResend} сек
      </span>
    </div>
  ) : (
    <Button
      className="h-fit w-full p-0 text-[0.75rem] leading-[1.2]"
      onClick={handleResend}
    >
      Отправить код повторно
    </Button>
  );
};
