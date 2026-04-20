package com.shop;

import jakarta.servlet.*;
import jakarta.servlet.http.*;
import java.io.*;
import java.util.*;
import model.CartItem;

public class CartServlet extends HttpServlet {
    protected void doPost(HttpServletRequest req,
                          HttpServletResponse res)
    throws ServletException, IOException {

        int    id    = Integer.parseInt(req.getParameter("id"));
        String name  = req.getParameter("name");
        double price = Double.parseDouble(req.getParameter("price"));

        HttpSession session = req.getSession();
        List<CartItem> cart =
            (List<CartItem>) session.getAttribute("cart");

        if (cart == null) {
            cart = new ArrayList<>();
        }

        cart.add(new CartItem(id, name, price));
        session.setAttribute("cart", cart);
        res.sendRedirect("cart.jsp");
    }
}