// In normalizer.ts
export function normalizeChartData(
  raw: any[],
  categories: string[],
  keyField: 'page_name' | 'button_name'
) {
  const map: Record<string, any> = {};

  raw.forEach(row => {
    const date = row.date;
    let key = row[keyField];

    // Clean up the key
    if (key) {
      if (keyField === 'button_name') {
        // Strip 'kur_button_' prefix: 'kur_button_login' -> 'login'
        key = key.replace(/^kur_button_/, '');
      } else if (keyField === 'page_name') {
        // Strip '_page' suffix: 'login_page' -> 'login'
        key = key.replace(/_page$/, '');
      }
      
      // Convert underscores to hyphens to match config
      // 'profil_kur' -> 'profil-kur', 'forgot_password' -> 'forgot-password'
      key = key.replace(/_/g, '-');
    }

    if (!map[date]) {
      map[date] = { name: date };
      categories.forEach(c => (map[date][c] = 0));
    }

    if (key && categories.includes(key)) {
      map[date][key] = row.count;
    }
  });

  return Object.values(map);
}

export function normalizeStatsData(
  raw: any[], 
  categories: string[],
  keyField: 'page_name' | 'button_name'
) {
  return categories.map(cat => {
    // Clean the category for matching
    const cleanCat = cat.replace(/_/g, '-');
    
    // Find matching row - need to clean the API's field name
    const found = raw.find(r => {
      let value = r.page || r.button || r.key;
      if (value) {
        if (keyField === 'button_name') {
          // Strip 'kur_button_' prefix: 'kur_button_register' -> 'register'
          value = value.replace(/^kur_button_/, '');
        } else if (keyField === 'page_name') {
          // Strip '_page' suffix: 'register_page' -> 'register'
          value = value.replace(/_page$/, '');
        }
        // Convert underscores to hyphens
        value = value.replace(/_/g, '-');
      }
      return value === cleanCat;
    });
    
    return {
      key: cat,
      count: found?.count ?? 0,
      min: found?.min ?? 0,
      max: found?.max ?? 0,
      avg: found?.avg ?? 0,
    };
  });
}