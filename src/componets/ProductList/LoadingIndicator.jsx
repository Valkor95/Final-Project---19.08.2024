import React from 'react';

import PropTypes from 'prop-types';

import { Box, CircularProgress, Typography } from '@mui/material';

function CircularWithValueLabel() {
  const [progress, setProgress] = React.useState(10);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prevProgress => (prevProgress >= 100 ? 0 : prevProgress + 10));
    }, 500);
    return () => {
      clearInterval(timer);
    };
  }, []);

  return <LoadingIndicator value={progress} />;
}

const LoadingIndicator = props => {
  const { value, ...progressProps } = props;
  const styles = loadingIndicatorStyles();

  return (
    <Box sx={styles.container}>
      <CircularProgress
        variant="determinate"
        value={value}
        {...progressProps}
      />
      <Box sx={styles.overlay}>
        <Typography
          variant="caption"
          component="div"
          sx={styles.label}
        >
          {`${Math.round(value)}%`}
        </Typography>
      </Box>
    </Box>
  );
};

const loadingIndicatorStyles = () => ({
  container: { position: 'relative', display: 'inline-flex' },
  overlay: {
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    position: 'absolute',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { color: 'text.secondary' },
});

LoadingIndicator.propTypes = {
  value: PropTypes.number.isRequired,
};

export default CircularWithValueLabel;
