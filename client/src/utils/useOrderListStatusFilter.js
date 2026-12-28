import { useMemo, useState } from 'react';
import { DEFAULT_LIST_STATUSES, shownStatusesForList } from './orderStatus.js';

/**
 * Home-list status filter: sent orders stay hidden unless the sent-view toggle is on.
 * The column filter still chooses among the other statuses.
 */
export default function useOrderListStatusFilter(
  showSentOnly,
  onShowSentOnlyChange,
  searching = false
) {
  const [columnStatuses, setColumnStatuses] = useState(() => new Set(DEFAULT_LIST_STATUSES));

  const shownStatuses = useMemo(
    () => shownStatusesForList(columnStatuses, showSentOnly, searching),
    [columnStatuses, showSentOnly, searching]
  );

  const toggleShownStatus = (id) => {
    if (id === 'sent') {
      onShowSentOnlyChange?.(!showSentOnly);
      return;
    }
    if (showSentOnly) onShowSentOnlyChange?.(false);
    setColumnStatuses((prev) => {
      const next = new Set(prev);
      next.delete('sent');
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return { shownStatuses, toggleShownStatus };
}
