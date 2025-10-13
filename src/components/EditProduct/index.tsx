import { useState, type ChangeEvent } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store/store";
import { updateProduct } from "../../store/productsSlice";
import { v4 as uuidv4 } from "uuid";
import type { Comment, Product } from "../../types";
import { productFormFields } from "../AddProductForm";
import { ProductForm } from "../ProductForm";

type Props = {
  product: Product;
  onModalClose: () => void;
};

export const EditProductForm = ({ product, onModalClose }: Props) => {
  const [productInfo, setProductInfo] = useState<Product>(product);
  const [comments, setComments] = useState<Comment[]>(
    product.comments ? product.comments : []
  );
  const [newComment, setNewComment] = useState("");

  const dispatch = useDispatch<AppDispatch>();

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { value, name, type } = e.target;
    let sanitizedValue: string | number = value;

    if (type === "number") {
      sanitizedValue = value.replace(/^0+(?=\d)/, "").replace(/[.,]/g, "");
      if (sanitizedValue === "") sanitizedValue = "0";
      sanitizedValue = Number(sanitizedValue);
    }

    setProductInfo((prev) => ({
      ...prev,
      [name]: sanitizedValue,
    }));
  };

  const addComment = () => {
    if (!newComment.trim()) return;
    const comment: Comment = {
      id: uuidv4(),
      productId: product.id,
      description: newComment,
      date: new Date().toLocaleString(),
    };
    setComments((prev) => [...prev, comment]);
    setNewComment("");
  };

  const removeComment = (id: string) => {
    setComments((prev) => prev.filter((c) => c.id !== id));
  };

  const onProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedProduct: Product = {
      ...productInfo,
      id: product.id,
      comments,
    };
    dispatch(updateProduct(updatedProduct));
    onModalClose();
  };

  return (
    <ProductForm
      title="Edit Product"
      onSubmit={onProductSubmit}
      productInfo={productInfo}
      confirmBtn="Edit"
      formFields={productFormFields}
      onInputChange={onChange}
      onCancelBtnClick={onModalClose}
    >
      <div className="form-comments">
        <div className="add-comment">
          <input
            type="text"
            placeholder="Add comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="form-input"
          />
          <button
            type="button"
            onClick={addComment}
            className="btn btn-confirm"
          >
            Add
          </button>
        </div>

        <ul className="comments-list">
          {comments.map((c) => (
            <li key={c.id} className="comment-item">
              <span>{c.description}</span>
              <small>{c.date}</small>
              <button
                type="button"
                onClick={() => removeComment(c.id)}
                className="btn btn-cancel"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </ProductForm>
  );
};
