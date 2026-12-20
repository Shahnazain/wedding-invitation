import { useEffect, useMemo, useState } from 'react';

const MS_PER_SECOND = 1000;
const MS_PER_MINUTE = 60 * MS_PER_SECOND;
const MS_PER_HOUR = 60 * MS_PER_MINUTE;
const MS_PER_DAY = 24 * MS_PER_HOUR;

/**
 * Formats the current instant in the specified IANA timezone (e.g., Asia/Kolkata)
 * to verify exact wall-clock alignment while computing delta from UTC epoch
 * parsed from an offset-aware ISO timestamp (2027-01-17T10:00:00+05:30).
 */
function getZonedNowParts(timeZone) {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(new Date());
  const map = {};
  for (const part of parts) {
    if (part.type !== 'literal') {
      map[part.type] = Number(part.value);
    }
  }
  const hour = map.hour === 24 ? 0 : map.hour;
  return Date.UTC(map.year, map.month - 1, map.day, hour, map.minute, map.second);
}

function getTargetWallUtc(targetIso, timeZone) {
  const targetDate = new Date(targetIso);
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(targetDate);
  const map = {};
  for (const part of parts) {
    if (part.type !== 'literal') {
      map[part.type] = Number(part.value);
    }
  }
  const hour = map.hour === 24 ? 0 : map.hour;
  return Date.UTC(map.year, map.month - 1, map.day, hour, map.minute, map.second);
}

function computeRemaining(targetWallUtc, timeZone) {
  const nowWallUtc = getZonedNowParts(timeZone);
  const diff = targetWallUtc - nowWallUtc;

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isComplete: true,
    };
  }

  const days = Math.floor(diff / MS_PER_DAY);
  const hours = Math.floor((diff % MS_PER_DAY) / MS_PER_HOUR);
  const minutes = Math.floor((diff % MS_PER_HOUR) / MS_PER_MINUTE);
  const seconds = Math.floor((diff % MS_PER_MINUTE) / MS_PER_SECOND);

  return {
    days,
    hours,
    minutes,
    seconds,
    isComplete: false,
  };
}

export function useCountdown(targetIso, timeZone = 'Asia/Kolkata') {
  const targetWallUtc = useMemo(
    () => getTargetWallUtc(targetIso, timeZone),
    [targetIso, timeZone]
  );

  const [timeLeft, setTimeLeft] = useState(() =>
    computeRemaining(targetWallUtc, timeZone)
  );

  useEffect(() => {
    setTimeLeft(computeRemaining(targetWallUtc, timeZone));

    const timer = window.setInterval(() => {
      setTimeLeft(computeRemaining(targetWallUtc, timeZone));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [targetWallUtc, timeZone]);

  return timeLeft;
}

