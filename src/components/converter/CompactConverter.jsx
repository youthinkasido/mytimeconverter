import React, { useState, useEffect } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, ArrowRight, ArrowDown, Clock } from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";

const POPULAR_TIMEZONES = [
  // Americas
  { value: "America/New_York", label: "EST/EDT", flag: "🇺🇸", location: "New York, USA" },
  { value: "America/Chicago", label: "CST/CDT", flag: "🇺🇸", location: "Chicago, USA" },
  { value: "America/Denver", label: "MST/MDT", flag: "🇺🇸", location: "Denver, USA" },
  { value: "America/Los_Angeles", label: "PST/PDT", flag: "🇺🇸", location: "Los Angeles, USA" },
  { value: "America/Sao_Paulo", label: "BRT", flag: "🇧🇷", location: "São Paulo, Brazil" },
  { value: "America/Toronto", label: "EST/EDT", flag: "🇨🇦", location: "Toronto, Canada" },
  { value: "America/Mexico_City", label: "CST/CDT", flag: "🇲🇽", location: "Mexico City, Mexico" },
  
  // Europe & Africa
  { value: "Europe/London", label: "GMT/BST", flag: "🇬🇧", location: "London, UK" },
  { value: "Europe/Berlin", label: "CET/CEST", flag: "🇩🇪", location: "Berlin, Germany" },
  { value: "Europe/Paris", label: "CET/CEST", flag: "🇫🇷", location: "Paris, France" },
  { value: "Europe/Rome", label: "CET/CEST", flag: "🇮🇹", location: "Rome, Italy" },
  { value: "Europe/Moscow", label: "MSK", flag: "🇷🇺", location: "Moscow, Russia" },

  // Asia
  { value: "Asia/Dubai", label: "GST", flag: "🇦🇪", location: "Dubai, UAE" },
  { value: "Asia/Kolkata", label: "IST", flag: "🇮🇳", location: "Kolkata, India" },
  { value: "Asia/Shanghai", label: "CST", flag: "🇨🇳", location: "Shanghai, China" },
  { value: "Asia/Tokyo", label: "JST", flag: "🇯🇵", location: "Tokyo, Japan" },
  { value: "Asia/Singapore", label: "SGT", flag: "🇸🇬", location: "Singapore" },
  { value: "Asia/Hong_Kong", label: "HKT", flag: "🇭🇰", location: "Hong Kong" },
  
  // Australia & Oceania
  { value: "Australia/Sydney", label: "AEST/AEDT", flag: "🇦🇺", location: "Sydney, Australia" },
  { value: "Australia/Perth", label: "AWST", flag: "🇦🇺", location: "Perth, Australia" },
  { value: "Pacific/Auckland", label: "NZST/NZDT", flag: "🇳🇿", location: "Auckland, New Zealand" },
];

export default function CompactConverter() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState("12:00");
  const [sourceTimezone, setSourceTimezone] = useState("");
  const [targetTimezone, setTargetTimezone] = useState("");

  useEffect(() => {
    const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    setSourceTimezone(userTimezone || "America/New_York");
    
    const savedTargetTimezone = localStorage.getItem("targetTimezone");
    setTargetTimezone(savedTargetTimezone || "Europe/London");
    
    const now = new Date();
    setSelectedTime(format(now, "HH:mm"));
  }, []);

  useEffect(() => {
    if (targetTimezone) {
      localStorage.setItem("targetTimezone", targetTimezone);
    }
  }, [targetTimezone]);

  const setCurrentDateTime = () => {
    const now = new Date();
    setSelectedDate(now);
    setSelectedTime(format(now, "HH:mm"));
  };

  const getConvertedTime = () => {
    if (!selectedDate || !selectedTime || !sourceTimezone || !targetTimezone) {
      return { time: "--:-- --", date: "Select all options", day: "" };
    }

    try {
      const dateStr = format(selectedDate, "yyyy-MM-dd");
      const [year, month, day] = dateStr.split('-').map(Number);
      const [hour, minute] = selectedTime.split(':').map(Number);
      
      const referenceDate = new Date(Date.UTC(year, month - 1, day, hour, minute));
      const formatOptions = { year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: false };

      const sourceFormatter = new Intl.DateTimeFormat('en-US', { timeZone: sourceTimezone, ...formatOptions });
      const sourceParts = sourceFormatter.formatToParts(referenceDate).reduce((acc, p) => { acc[p.type] = p.value; return acc; }, {});
      const sourceInUtc = Date.UTC(sourceParts.year, sourceParts.month - 1, sourceParts.day, sourceParts.hour, sourceParts.minute, sourceParts.second);
      
      const utcFormatter = new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', ...formatOptions });
      const utcParts = utcFormatter.formatToParts(referenceDate).reduce((acc, p) => { acc[p.type] = p.value; return acc; }, {});
      const utcInUtc = Date.UTC(utcParts.year, utcParts.month - 1, utcParts.day, utcParts.hour, utcParts.minute, utcParts.second);

      const offset = utcInUtc - sourceInUtc;

      const userInputAsDate = new Date(Date.UTC(year, month - 1, day, hour, minute));
      const correctedDate = new Date(userInputAsDate.getTime() + offset);

      const targetTimeFormatter = new Intl.DateTimeFormat('en-US', { timeZone: targetTimezone, hour: 'numeric', minute: '2-digit', hour12: true });
      const targetDateFormatter = new Intl.DateTimeFormat('en-US', { timeZone: targetTimezone, year: 'numeric', month: 'long', day: 'numeric' });
      const targetDayFormatter = new Intl.DateTimeFormat('en-US', { timeZone: targetTimezone, weekday: 'long' });

      return {
        time: targetTimeFormatter.format(correctedDate),
        date: targetDateFormatter.format(correctedDate),
        day: targetDayFormatter.format(correctedDate),
      };
    } catch (e) {
      return { time: "Error", date: "Invalid input", day: "" };
    }
  };

  const { time, date, day } = getConvertedTime();

  const selectedSourceTimezone = POPULAR_TIMEZONES.find(tz => tz.value === sourceTimezone);
  const selectedTargetTimezone = POPULAR_TIMEZONES.find(tz => tz.value === targetTimezone);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-2xl shadow-lg border border-slate-200/60 p-4 w-full max-w-md mx-auto"
    >
      {/* From Section */}
      <div className="bg-slate-50/70 rounded-xl p-3 mb-3">
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">From</label>
          <Button
            variant="ghost"
            size="sm"
            onClick={setCurrentDateTime}
            className="h-6 w-6 p-0 text-slate-500 hover:text-blue-600 hover:bg-blue-50"
            title="Set to current time"
          >
            <Clock className="h-3.5 w-3.5" />
          </Button>
        </div>
        
        <Select value={sourceTimezone} onValueChange={setSourceTimezone}>
          <SelectTrigger className="h-8 bg-white text-xs mb-2 w-full">
            {selectedSourceTimezone ? (
              <span className="flex items-center gap-2 text-xs truncate">
                {selectedSourceTimezone.flag} {selectedSourceTimezone.location}
              </span>
            ) : (
              <SelectValue placeholder="Source timezone" />
            )}
          </SelectTrigger>
          <SelectContent>
            {POPULAR_TIMEZONES.map((timezone) => (
              <SelectItem key={timezone.value} value={timezone.value}>
                <div className="flex items-center gap-2 text-xs">
                  <span>{timezone.flag}</span>
                  <span>
                    <span className="font-medium text-slate-800">{timezone.location}</span>
                    <span className="text-slate-500 ml-1.5">({timezone.label})</span>
                  </span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        
        <div className="grid grid-cols-2 gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-full justify-start font-normal h-8 bg-white text-xs">
                <CalendarIcon className="mr-1.5 h-3 w-3" />
                {selectedDate ? format(selectedDate, 'MMM d') : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} initialFocus />
            </PopoverContent>
          </Popover>
          <Input
            type="time"
            value={selectedTime}
            onChange={(e) => setSelectedTime(e.target.value)}
            className="h-8 bg-white text-center font-mono text-xs"
          />
        </div>
      </div>

      {/* Arrow */}
      <div className="flex justify-center my-2">
        <ArrowDown className="w-4 h-4 text-slate-400 md:hidden" />
        <ArrowRight className="w-4 h-4 text-slate-400 hidden md:block" />
      </div>

      {/* To Section */}
      <div className="bg-blue-50/50 rounded-xl p-3">
        <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2 block">To</label>
        
        <Select value={targetTimezone} onValueChange={setTargetTimezone}>
          <SelectTrigger className="h-8 bg-white text-xs mb-2 w-full">
             {selectedTargetTimezone ? (
              <span className="flex items-center gap-2 text-xs truncate">
                {selectedTargetTimezone.flag} {selectedTargetTimezone.location}
              </span>
            ) : (
              <SelectValue placeholder="Target timezone" />
            )}
          </SelectTrigger>
          <SelectContent>
            {POPULAR_TIMEZONES.map((timezone) => (
              <SelectItem key={timezone.value} value={timezone.value}>
                <div className="flex items-center gap-2 text-xs">
                  <span>{timezone.flag}</span>
                  <span>
                    <span className="font-medium text-slate-800">{timezone.location}</span>
                    <span className="text-slate-500 ml-1.5">({timezone.label})</span>
                  </span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg p-3 text-center">
          <p className="text-2xl font-bold">{time}</p>
          <p className="text-xs opacity-90">{day}</p>
          <p className="text-xs opacity-80">{date}</p>
        </div>
      </div>
    </motion.div>
  );
}