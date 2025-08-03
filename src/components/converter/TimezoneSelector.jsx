import React from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { MapPin } from "lucide-react";
import { motion } from "framer-motion";

const POPULAR_TIMEZONES = [
  { value: "America/New_York", label: "New York (EST/EDT)" },
  { value: "America/Los_Angeles", label: "Los Angeles (PST/PDT)" },
  { value: "America/Chicago", label: "Chicago (CST/CDT)" },
  { value: "Europe/London", label: "London (GMT/BST)" },
  { value: "Europe/Paris", label: "Paris (CET/CEST)" },
  { value: "Europe/Berlin", label: "Berlin (CET/CEST)" },
  { value: "Asia/Tokyo", label: "Tokyo (JST)" },
  { value: "Asia/Shanghai", label: "Shanghai (CST)" },
  { value: "Asia/Kolkata", label: "Mumbai (IST)" },
  { value: "Australia/Sydney", label: "Sydney (AEST/AEDT)" },
  { value: "Pacific/Auckland", label: "Auckland (NZST/NZDT)" },
  { value: "America/Sao_Paulo", label: "São Paulo (BRT)" },
  { value: "Asia/Dubai", label: "Dubai (GST)" },
  { value: "Asia/Hong_Kong", label: "Hong Kong (HKT)" },
  { value: "Europe/Moscow", label: "Moscow (MSK)" },
  { value: "America/Toronto", label: "Toronto (EST/EDT)" },
  { value: "America/Vancouver", label: "Vancouver (PST/PDT)" },
  { value: "Europe/Rome", label: "Rome (CET/CEST)" },
  { value: "Asia/Singapore", label: "Singapore (SGT)" },
  { value: "America/Mexico_City", label: "Mexico City (CST/CDT)" }
];

export default function TimezoneSelector({ selectedTimezone, onTimezoneChange }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-white rounded-2xl shadow-sm border border-slate-200/60 p-6"
    >
      <h3 className="text-lg font-semibold text-slate-800 mb-6 flex items-center">
        <MapPin className="w-5 h-5 mr-2 text-blue-600" />
        Source Timezone
      </h3>
      
      <div className="space-y-3">
        <Label htmlFor="timezone" className="text-sm font-medium text-slate-700">
          Your current timezone
        </Label>
        <Select value={selectedTimezone} onValueChange={onTimezoneChange}>
          <SelectTrigger className="h-11 bg-slate-50 border-slate-200 hover:bg-slate-100 transition-colors">
            <SelectValue placeholder="Select your timezone" />
          </SelectTrigger>
          <SelectContent className="max-h-64 bg-white">
            {POPULAR_TIMEZONES.map((timezone) => (
              <SelectItem 
                key={timezone.value} 
                value={timezone.value}
                className="hover:bg-slate-50 focus:bg-blue-50 focus:text-blue-900"
              >
                {timezone.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </motion.div>
  );
}