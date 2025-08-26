import { useState, useEffect } from "react";
import { getAdminData, saveAdminData, AdminData } from "@/lib/adminData";
import {
  AdminSection,
  FormGroup,
  ImageUpload,
  DynamicList,
  RatingInput,
  IconSelector,
} from "@/components/admin/AdminComponents";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type ProductItem = AdminData["products"][0];

const ProductsAdmin = () => {
  const [data, setData] = useState<AdminData["products"]>([]);
  const [saving, setSaving] = useState(false);
  const [originalData, setOriginalData] = useState<AdminData["products"]>([]);

  useEffect(() => {
    const adminData = getAdminData();
    setData(adminData.products);
    setOriginalData(adminData.products);
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      saveAdminData({ products: data });
      setOriginalData(data);
      alert("Products saved successfully!");
    } catch (error) {
      alert("Failed to save changes");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setData(originalData);
  };

  const createNewProduct = (): ProductItem => ({
    id: Date.now(),
    name: "",
    shortName: "",
    description: "",
    size: "",
    price: "$0.00",
    rating: 5,
    reviewCount: 0,
    image: "",
    walmartLink: "",
    bulletPoints: [],
    tags: [],
    whatsIncluded: [],
    shippingReturns: [],
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Products Management
        </h1>
        <p className="text-gray-600 mt-2">
          Manage product information, images, and descriptions
        </p>
      </div>

      <AdminSection
        title="Products Configuration"
        description="Configure product listings and details"
        onSave={handleSave}
        onReset={handleReset}
        saving={saving}
      >
        <DynamicList
          title="Products"
          items={data}
          onItemsChange={setData}
          createNewItem={createNewProduct}
          addButtonText="Add Product"
          renderItem={(product, index, onChange) => (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <FormGroup label="Product Name">
                    <Textarea
                      value={product.name}
                      onChange={(e) =>
                        onChange({ ...product, name: e.target.value })
                      }
                      placeholder="Full product name"
                      rows={2}
                    />
                  </FormGroup>
                  <FormGroup label="Short Name">
                    <Input
                      value={product.shortName}
                      onChange={(e) =>
                        onChange({ ...product, shortName: e.target.value })
                      }
                      placeholder="Shortened name for cards"
                    />
                  </FormGroup>
                  <FormGroup label="Size">
                    <Input
                      value={product.size}
                      onChange={(e) =>
                        onChange({ ...product, size: e.target.value })
                      }
                      placeholder="e.g., 35 ct"
                    />
                  </FormGroup>
                </div>

                <div className="space-y-4">
                  <FormGroup label="Price">
                    <Input
                      value={product.price}
                      onChange={(e) =>
                        onChange({ ...product, price: e.target.value })
                      }
                      placeholder="$22.97"
                    />
                  </FormGroup>
                  <FormGroup label="Rating">
                    <RatingInput
                      value={product.rating}
                      onChange={(rating) => onChange({ ...product, rating })}
                    />
                  </FormGroup>
                  <FormGroup label="Review Count">
                    <Input
                      type="number"
                      value={product.reviewCount}
                      onChange={(e) =>
                        onChange({
                          ...product,
                          reviewCount: parseInt(e.target.value) || 0,
                        })
                      }
                      placeholder="286"
                    />
                  </FormGroup>
                </div>
              </div>

              <FormGroup label="Description">
                <Textarea
                  value={product.description}
                  onChange={(e) =>
                    onChange({ ...product, description: e.target.value })
                  }
                  placeholder="Product description"
                  rows={3}
                />
              </FormGroup>

              <FormGroup label="Walmart Link">
                <Input
                  value={product.walmartLink}
                  onChange={(e) =>
                    onChange({ ...product, walmartLink: e.target.value })
                  }
                  placeholder="https://www.walmart.com/ip/..."
                />
              </FormGroup>

              <ImageUpload
                label="Product Image"
                description="Product image (recommended: 800x800px)"
                value={product.image}
                onChange={(image) => onChange({ ...product, image })}
              />

              <FormGroup label="Bullet Points">
                <Textarea
                  value={product.bulletPoints.join("\n")}
                  onChange={(e) =>
                    onChange({
                      ...product,
                      bulletPoints: e.target.value
                        .split("\n")
                        .filter((point) => point.trim()),
                    })
                  }
                  placeholder="Enter each bullet point on a new line"
                  rows={6}
                />
              </FormGroup>

              {/* What's Included Section */}
              <FormGroup
                label="What's Included"
                description="Items shown in the 'What's included' section of the product modal"
              >
                <DynamicList
                  title=""
                  items={product.whatsIncluded || []}
                  onItemsChange={(items) =>
                    onChange({ ...product, whatsIncluded: items })
                  }
                  createNewItem={() => ({ icon: "Package", text: "" })}
                  addButtonText="Add Item"
                  renderItem={(item, index, onItemChange) => (
                    <div className="grid grid-cols-3 gap-3 items-center">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">
                          Icon
                        </label>
                        <IconSelector
                          value={item.icon}
                          onChange={(icon) => onItemChange({ ...item, icon })}
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="text-sm font-medium text-gray-700 mb-1 block">
                          Description
                        </label>
                        <Input
                          value={item.text}
                          onChange={(e) =>
                            onItemChange({ ...item, text: e.target.value })
                          }
                          placeholder="e.g., Premium variety of snacks"
                        />
                      </div>
                    </div>
                  )}
                />
              </FormGroup>

              {/* Shipping & Returns Section */}
              <FormGroup
                label="Shipping & Returns"
                description="Items shown in the 'Shipping & Returns' section of the product modal"
              >
                <DynamicList
                  title=""
                  items={product.shippingReturns || []}
                  onItemsChange={(items) =>
                    onChange({ ...product, shippingReturns: items })
                  }
                  createNewItem={() => ({ icon: "CheckCircle", text: "" })}
                  addButtonText="Add Item"
                  renderItem={(item, index, onItemChange) => (
                    <div className="grid grid-cols-3 gap-3 items-center">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">
                          Icon
                        </label>
                        <IconSelector
                          value={item.icon}
                          onChange={(icon) => onItemChange({ ...item, icon })}
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="text-sm font-medium text-gray-700 mb-1 block">
                          Description
                        </label>
                        <Input
                          value={item.text}
                          onChange={(e) =>
                            onItemChange({ ...item, text: e.target.value })
                          }
                          placeholder="e.g., Free shipping on orders over $35"
                        />
                      </div>
                    </div>
                  )}
                />
              </FormGroup>
            </div>
          )}
        />
      </AdminSection>
    </div>
  );
};

export default ProductsAdmin;
