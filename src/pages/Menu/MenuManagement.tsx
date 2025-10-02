import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Switch,
  FormControlLabel,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Divider,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Restaurant,
  Visibility,
  VisibilityOff,
  Star,
  AttachMoney,
} from '@mui/icons-material';
import { Product, Category } from '../../types';

const MenuManagement: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Adana Kebap',
      description: 'Acılı kıyma ile hazırlanan geleneksel kebap',
      price: 150,
      categoryId: '1',
      category: { id: '1', name: 'Ana Yemekler', isActive: true, sortOrder: 1, createdAt: '', updatedAt: '' },
      image: '',
      isActive: true,
      isAvailable: true,
      ingredients: ['Kıyma', 'Soğan', 'Baharatlar'],
      allergens: ['Gluten'],
      preparationTime: 20,
      calories: 450,
      sortOrder: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '2',
      name: 'Lahmacun',
      description: 'İnce hamur üzerine kıyma ve sebze karışımı',
      price: 25,
      categoryId: '1',
      category: { id: '1', name: 'Ana Yemekler', isActive: true, sortOrder: 1, createdAt: '', updatedAt: '' },
      image: '',
      isActive: true,
      isAvailable: true,
      ingredients: ['Hamur', 'Kıyma', 'Domates', 'Soğan'],
      allergens: ['Gluten'],
      preparationTime: 15,
      calories: 280,
      sortOrder: 2,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '3',
      name: 'Ayran',
      description: 'Ev yapımı serinletici içecek',
      price: 8,
      categoryId: '2',
      category: { id: '2', name: 'İçecekler', isActive: true, sortOrder: 2, createdAt: '', updatedAt: '' },
      image: '',
      isActive: true,
      isAvailable: true,
      ingredients: ['Yoğurt', 'Su', 'Tuz'],
      allergens: ['Süt'],
      preparationTime: 2,
      calories: 50,
      sortOrder: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '4',
      name: 'Çay',
      description: 'Türk çayı',
      price: 5,
      categoryId: '2',
      category: { id: '2', name: 'İçecekler', isActive: true, sortOrder: 2, createdAt: '', updatedAt: '' },
      image: '',
      isActive: true,
      isAvailable: true,
      ingredients: ['Çay yaprağı', 'Su'],
      allergens: [],
      preparationTime: 3,
      calories: 2,
      sortOrder: 2,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '5',
      name: 'Baklava',
      description: 'Geleneksel Türk tatlısı',
      price: 35,
      categoryId: '3',
      category: { id: '3', name: 'Tatlılar', isActive: true, sortOrder: 3, createdAt: '', updatedAt: '' },
      image: '',
      isActive: true,
      isAvailable: true,
      ingredients: ['Yufka', 'Ceviz', 'Şeker', 'Tereyağı'],
      allergens: ['Gluten', 'Fındık'],
      preparationTime: 45,
      calories: 320,
      sortOrder: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '6',
      name: 'Künefe',
      description: 'Sıcak peynirli tatlı',
      price: 40,
      categoryId: '3',
      category: { id: '3', name: 'Tatlılar', isActive: true, sortOrder: 3, createdAt: '', updatedAt: '' },
      image: '',
      isActive: true,
      isAvailable: true,
      ingredients: ['Tel kadayıf', 'Peynir', 'Şeker şurubu'],
      allergens: ['Gluten', 'Süt'],
      preparationTime: 20,
      calories: 280,
      sortOrder: 2,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '7',
      name: 'Patates Kızartması',
      description: 'Çıtır patates kızartması',
      price: 15,
      categoryId: '4',
      category: { id: '4', name: 'Atıştırmalıklar', isActive: true, sortOrder: 4, createdAt: '', updatedAt: '' },
      image: '',
      isActive: true,
      isAvailable: true,
      ingredients: ['Patates', 'Yağ', 'Tuz'],
      allergens: [],
      preparationTime: 10,
      calories: 200,
      sortOrder: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '8',
      name: 'Çiğ Köfte',
      description: 'Acılı çiğ köfte',
      price: 20,
      categoryId: '4',
      category: { id: '4', name: 'Atıştırmalıklar', isActive: true, sortOrder: 4, createdAt: '', updatedAt: '' },
      image: '',
      isActive: true,
      isAvailable: true,
      ingredients: ['Bulgur', 'Domates', 'Soğan', 'Baharatlar'],
      allergens: ['Gluten'],
      preparationTime: 15,
      calories: 150,
      sortOrder: 2,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ]);

  const [categories] = useState<Category[]>([
    { id: '1', name: 'Ana Yemekler', description: 'Ana yemek seçenekleri', isActive: true, sortOrder: 1, createdAt: '', updatedAt: '' },
    { id: '2', name: 'İçecekler', description: 'Soğuk ve sıcak içecekler', isActive: true, sortOrder: 2, createdAt: '', updatedAt: '' },
    { id: '3', name: 'Tatlılar', description: 'Geleneksel ve modern tatlılar', isActive: true, sortOrder: 3, createdAt: '', updatedAt: '' },
    { id: '4', name: 'Atıştırmalıklar', description: 'Hafif atıştırmalıklar', isActive: true, sortOrder: 4, createdAt: '', updatedAt: '' },
  ]);

  const [openDialog, setOpenDialog] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: 0,
    categoryId: '',
    isActive: true,
    isAvailable: true,
    ingredients: '',
    allergens: '',
    preparationTime: 0,
    calories: 0,
  });

  const handleOpenDialog = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        description: product.description,
        price: product.price,
        categoryId: product.categoryId,
        isActive: product.isActive,
        isAvailable: product.isAvailable,
        ingredients: product.ingredients?.join(', ') || '',
        allergens: product.allergens?.join(', ') || '',
        preparationTime: product.preparationTime || 0,
        calories: product.calories || 0,
      });
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        description: '',
        price: 0,
        categoryId: '',
        isActive: true,
        isAvailable: true,
        ingredients: '',
        allergens: '',
        preparationTime: 0,
        calories: 0,
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingProduct(null);
  };

  const handleSave = () => {
    const newProduct: Product = {
      id: editingProduct?.id || Date.now().toString(),
      name: formData.name,
      description: formData.description,
      price: formData.price,
      categoryId: formData.categoryId,
      category: categories.find(c => c.id === formData.categoryId),
      isActive: formData.isActive,
      isAvailable: formData.isAvailable,
      ingredients: formData.ingredients.split(',').map(i => i.trim()).filter(i => i),
      allergens: formData.allergens.split(',').map(a => a.trim()).filter(a => a),
      preparationTime: formData.preparationTime,
      calories: formData.calories,
      sortOrder: products.length + 1,
      createdAt: editingProduct?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (editingProduct) {
      setProducts(products.map(p => p.id === editingProduct.id ? newProduct : p));
    } else {
      setProducts([...products, newProduct]);
    }

    handleCloseDialog();
  };

  const handleDelete = (productId: string) => {
    setProducts(products.filter(p => p.id !== productId));
  };

  const toggleProductStatus = (productId: string) => {
    setProducts(products.map(p => 
      p.id === productId ? { ...p, isActive: !p.isActive } : p
    ));
  };

  const toggleProductAvailability = (productId: string) => {
    setProducts(products.map(p => 
      p.id === productId ? { ...p, isAvailable: !p.isAvailable } : p
    ));
  };

  const handleCategoryFilter = (categoryId: string) => {
    setSelectedCategory(categoryId);
  };

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.categoryId === selectedCategory);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 600 }}>
          Menü Yönetimi
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => handleOpenDialog()}
        >
          Yeni Ürün Ekle
        </Button>
      </Box>

      {/* Kategori Filtreleri */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Kategoriler
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Chip
            label="Tümü"
            variant={selectedCategory === 'all' ? 'filled' : 'outlined'}
            color={selectedCategory === 'all' ? 'primary' : 'default'}
            clickable
            onClick={() => handleCategoryFilter('all')}
            sx={{ mb: 1 }}
          />
          {categories.map((category) => (
            <Chip
              key={category.id}
              label={category.name}
              variant={selectedCategory === category.id ? 'filled' : 'outlined'}
              color={selectedCategory === category.id ? 'primary' : 'default'}
              clickable
              onClick={() => handleCategoryFilter(category.id)}
              sx={{ mb: 1 }}
            />
          ))}
        </Box>
      </Box>

      {/* Ürün Listesi */}
      <Grid container spacing={3}>
        {filteredProducts.map((product) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={product.id}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>
                    <Restaurant />
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h6" gutterBottom>
                      {product.name}
                    </Typography>
                    <Chip
                      label={product.category?.name}
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                  </Box>
                </Box>

                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {product.description}
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <AttachMoney sx={{ fontSize: 16, mr: 0.5 }} />
                  <Typography variant="h6" color="primary">
                    ₺{product.price}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Chip
                    label={product.isActive ? 'Aktif' : 'Pasif'}
                    size="small"
                    color={product.isActive ? 'success' : 'default'}
                  />
                  <Chip
                    label={product.isAvailable ? 'Mevcut' : 'Stok Yok'}
                    size="small"
                    color={product.isAvailable ? 'success' : 'error'}
                  />
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Hazırlık: {product.preparationTime} dk
                    </Typography>
                    {product.calories && (
                      <Typography variant="caption" color="text.secondary" sx={{ ml: 2 }}>
                        {product.calories} kalori
                      </Typography>
                    )}
                  </Box>
                  <Box>
                    <IconButton
                      size="small"
                      onClick={() => toggleProductStatus(product.id)}
                      color={product.isActive ? 'success' : 'default'}
                    >
                      {product.isActive ? <Visibility /> : <VisibilityOff />}
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleOpenDialog(product)}
                      color="primary"
                    >
                      <Edit />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleDelete(product.id)}
                      color="error"
                    >
                      <Delete />
                    </IconButton>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Ürün Ekleme/Düzenleme Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>
          {editingProduct ? 'Ürün Düzenle' : 'Yeni Ürün Ekle'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Ürün Adı"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Fiyat (₺)"
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                required
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                label="Açıklama"
                multiline
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <FormControl fullWidth required>
                <InputLabel>Kategori</InputLabel>
                <Select
                  value={formData.categoryId}
                  onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                  label="Kategori"
                >
                  {categories.map((category) => (
                    <MenuItem key={category.id} value={category.id}>
                      {category.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Hazırlık Süresi (dakika)"
                type="number"
                value={formData.preparationTime}
                onChange={(e) => setFormData({ ...formData, preparationTime: Number(e.target.value) })}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Kalori"
                type="number"
                value={formData.calories}
                onChange={(e) => setFormData({ ...formData, calories: Number(e.target.value) })}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="İçindekiler (virgülle ayırın)"
                value={formData.ingredients}
                onChange={(e) => setFormData({ ...formData, ingredients: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                label="Alerjenler (virgülle ayırın)"
                value={formData.allergens}
                onChange={(e) => setFormData({ ...formData, allergens: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  />
                }
                label="Aktif"
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={formData.isAvailable}
                    onChange={(e) => setFormData({ ...formData, isAvailable: e.target.checked })}
                  />
                }
                label="Mevcut"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>İptal</Button>
          <Button onClick={handleSave} variant="contained">
            {editingProduct ? 'Güncelle' : 'Ekle'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default MenuManagement;
