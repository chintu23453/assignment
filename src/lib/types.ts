export type Contact = {
  id: string;
  name: string;
  email: string;
  phone: string;
  createdAt: Date;
};

export type ContactFormProps = {
  setOpen?: (open: boolean) => void;
};
