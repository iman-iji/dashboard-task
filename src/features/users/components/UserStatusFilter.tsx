import { FormControl, FormControlLabel, FormLabel, Paper, Radio, RadioGroup } from "@mui/material";
import type { ApprovalStatus } from "../model/user.types";

interface UserStatusFilterProps {
  value: ApprovalStatus | "all";
  onChange: (value: ApprovalStatus | "all") => void;
}

export function UserStatusFilter({ value, onChange }: UserStatusFilterProps) {
  return (
    <Paper sx={{ p: { xs: 1.5, md: 1.25 }, border: 1, borderColor: "divider" }} variant="outlined">
      <FormControl
        fullWidth
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "150px minmax(0, 1fr)" },
          gap: { xs: 1, md: 2 },
          alignItems: "center",
        }}
      >
        <FormLabel id="approval-filter-label" sx={{ color: "text.primary", fontWeight: 750 }}>
          نمایش انتخابی
        </FormLabel>
        <RadioGroup
          aria-labelledby="approval-filter-label"
          onChange={(event) => onChange(event.target.value as ApprovalStatus | "all")}
          row
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" },
          }}
          value={value}
        >
          <FormControlLabel control={<Radio />} label="همه" value="all" />
          <FormControlLabel control={<Radio />} label="در انتظار تأیید" value="pending" />
          <FormControlLabel control={<Radio />} label="تأییدشده" value="approved" />
          <FormControlLabel control={<Radio />} label="ردشده" value="rejected" />
        </RadioGroup>
      </FormControl>
    </Paper>
  );
}
