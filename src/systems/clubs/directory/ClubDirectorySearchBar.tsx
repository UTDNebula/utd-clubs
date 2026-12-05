'use client';

import ClearIcon from '@mui/icons-material/Clear';
import SearchIcon from '@mui/icons-material/Search';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import Tooltip from '@mui/material/Tooltip';
import { useState } from 'react';
import theme from '@/lib/utils/theme';

type ClubDirectorySearchBarProps = {
  initialValue?: string;
  onChange?: (value: string) => void;
};

export default function ClubDirectorySearchBar({
  initialValue,
  onChange,
}: ClubDirectorySearchBarProps) {
  const [input, setInput] = useState(initialValue ?? '');
  return (
    <Box
      className="relative overflow-clip"
      sx={{
        borderRadius: theme.shape.borderRadius,
      }}
    >
      <TextField
        value={input}
        onChange={(e) => {
          const newValue = e.target.value;
          setInput(newValue);
          onChange?.(newValue);
        }}
        size="small"
        className="w-full"
        slotProps={{
          input: {
            endAdornment: (
              <InputAdornment
                position="end"
                className="text-neutral-800 dark:text-neutral-200"
              >
                {input ? (
                  <Tooltip title="clear search" disableInteractive>
                    <IconButton
                      onClick={() => {
                        setInput('');
                        onChange?.('');
                      }}
                      size="small"
                      className="-mr-1"
                    >
                      <ClearIcon color="inherit" />
                    </IconButton>
                  </Tooltip>
                ) : (
                  <SearchIcon color="inherit" />
                )}
              </InputAdornment>
            ),
            type: 'search',
            className: 'bg-white dark:bg-neutral-800 min-h-12',
            sx: {
              borderRadius: theme.shape.borderRadius,
            },
          },
        }}
        placeholder="Search clubs..."
      />
    </Box>
  );
}
